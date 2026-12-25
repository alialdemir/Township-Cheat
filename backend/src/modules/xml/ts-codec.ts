/**
 * Township GameInfo.xml codec: 0x79 wrapper + (LZ4 block | gzip) + XML.
 *
 * Ported faithful-to-byte from the original working Python `ts_codec.py`.
 * The 0x79 layer uses a MurmurHash2-derived keystream XOR with delta encoding,
 * and the final file size is part of the hash (zero padding is mandatory).
 */

import { gunzipSync } from 'node:zlib';
import * as lz4 from 'lz4js';

const M = 0x5bd1e995;
const R = 24;
const TABLE_SIZE = 0x2d7;
export const LZ4_MAGIC = Buffer.from([0x04, 0x22, 0x4d, 0x18]);

const u8 = (v: number): number => v & 0xff;
const u32 = (v: number): number => v >>> 0;

function mmh2(data: Uint8Array, length: number, seed: number): number {
  let h = u32(seed ^ length);
  let i = 0;
  let remaining = length;

  while (remaining >= 4) {
    let k = u32(data[i] | (data[i + 1] << 8) | (data[i + 2] << 16) | (data[i + 3] << 24));
    k = u32(Math.imul(k, M));
    k = u32(k ^ (k >>> R));
    k = u32(Math.imul(k, M));
    h = u32(Math.imul(h, M));
    h = u32(h ^ k);
    i += 4;
    remaining -= 4;
  }
  if (remaining >= 3) h = u32(h ^ (data[i + 2] << 16));
  if (remaining >= 2) h = u32(h ^ (data[i + 1] << 8));
  if (remaining >= 1) {
    h = u32(h ^ data[i]);
    h = u32(Math.imul(h, M));
  }
  h = u32(h ^ (h >>> 13));
  h = u32(Math.imul(h, M));
  h = u32(h ^ (h >>> 15));
  return u32(h);
}

function getHashTable(length: number, seed: number): Buffer {
  const table = Buffer.alloc(TABLE_SIZE);
  let h = u32(seed);
  const key = Buffer.allocUnsafe(4);
  for (let i = 0; i < TABLE_SIZE; i += 4) {
    key.writeUInt32LE(h, 0);
    h = mmh2(key, 4, length);
    const v = Buffer.allocUnsafe(4);
    v.writeUInt32LE(h, 0);
    const count = Math.min(4, TABLE_SIZE - i);
    v.copy(table, i, 0, count);
  }
  return table;
}

export function decode0x79(data: Buffer): Buffer {
  if (data.length < 8 || data[0] !== 0x79) {
    throw new Error(`0x79 bekleniyordu, ${data.length ? data[0].toString(16) : 'bos'} geldi`);
  }
  const hashLength = data.readUIntLE(1, 3);
  const hashSeed = data.readUInt32LE(4);
  const table = getHashTable(hashLength, u32(hashSeed + 4));

  const total = data.length;
  const size = u32((hashLength - (total ^ 0xc5eed)) ^ 0x396a8);
  if (size <= 0 || size > total - 8) {
    throw new Error(`gecersiz cozulen boyut: ${size}`);
  }

  const out = Buffer.from(data.subarray(8, 8 + size));
  let j = 0;
  for (let i = 0; i < size; i += 1) {
    let value = out[i];
    if (i > 0) value = u8(value - out[i - 1]);
    value ^= table[j];
    out[i] = value;
    j = (j + 1) % TABLE_SIZE;
  }
  return out;
}

export function encode0x79(
  raw: Buffer,
  seed: number = Math.floor(Math.random() * 0x100000000),
  totalLength: number = raw.length + 8,
): Buffer {
  const size = raw.length;
  const hashLength = u32((size ^ 0x396a8) + (totalLength ^ 0xc5eed));
  const s = u32(seed);

  const out = Buffer.allocUnsafe(8 + size);
  out[0] = 0x79;
  out.writeUIntLE(hashLength, 1, 3);
  out.writeUInt32LE(s, 4);
  raw.copy(out, 8);

  const table = getHashTable(hashLength, u32(s + 4));
  let prev = 0;
  let j = 0;
  for (let i = 8; i < 8 + size; i += 1) {
    const curr = out[i];
    out[i] = u8(prev + (curr ^ table[j]));
    prev = curr;
    j = (j + 1) % TABLE_SIZE;
  }
  return out;
}

/** LZ4 raw block decompression (no frame header; magic + 4-byte size handled here). */
function decompressLz4Block(payload: Buffer, declaredSize: number): Buffer {
  const block = payload.subarray(8);
  const dst = Buffer.alloc(Math.max(declaredSize, block.length));
  const size = lz4.decompressBlock(block, dst, 0, block.length, 0);
  return dst.subarray(0, size);
}

function emitLiteralCount(out: number[], count: number, tokenLow: number): void {
  let extra = count - 15;
  if (extra >= 0) {
    out.push((15 << 4) | tokenLow);
    while (extra >= 255) {
      out.push(255);
      extra -= 255;
    }
    out.push(extra);
  } else {
    out.push((count << 4) | tokenLow);
  }
}

const HASH_LOG = 16;
const HEAD_SIZE = 1 << HASH_LOG;
const CHAIN_BITS = 20;
const CHAIN_SIZE = 1 << CHAIN_BITS;
const CHAIN_MASK = CHAIN_SIZE - 1;
const MAX_SEARCH = 32;

/**
 * LZ4 raw block compression with bounded hash chains. Produces at least the
 * compression ratio of Python `lz4.block.compress(xml, store_size=False)` so
 * the re-encoded payload fits the original GameInfo.xml buffer size, while
 * keeping memory constant (~8 MB) even for very large files.
 */
export function compressLz4Block(xml: Buffer): Buffer {
  const len = xml.length;
  const matchLimit = len - 5;
  const searchLimit = matchLimit - 12;
  const out: number[] = [];
  const head = new Int32Array(HEAD_SIZE).fill(-1);
  const prev = new Int32Array(CHAIN_SIZE).fill(-1);

  const hashAt = (pos: number): number =>
    Math.imul(xml.readUInt32LE(pos), 2654435761) >>> (32 - HASH_LOG);
  const insert = (pos: number): void => {
    const h = hashAt(pos);
    prev[pos & CHAIN_MASK] = head[h];
    head[h] = pos;
  };

  let anchor = 0;
  let ip = 0;
  while (ip <= searchLimit) {
    const h = hashAt(ip);
    let bestLen = 0;
    let bestOff = 0;
    let cand = head[h];
    let steps = MAX_SEARCH;
    while (cand >= 0 && ip - cand <= 0xffff && steps > 0) {
      steps -= 1;
      if (xml.readUInt32LE(cand) === xml.readUInt32LE(ip)) {
        if (bestLen < 8 && cand + 8 <= ip && ip + 8 <= matchLimit &&
            xml.readUInt32LE(cand + 4) === xml.readUInt32LE(ip + 4)) {
          let rp = cand + 8;
          let cp = ip + 8;
          while (cp < matchLimit && xml[cp] === xml[rp]) {
            cp += 1;
            rp += 1;
          }
          bestLen = cp - ip;
          bestOff = ip - cand;
          if (bestLen >= 1024) break;
        } else if (bestLen < 4) {
          bestLen = 4;
          bestOff = ip - cand;
        }
      }
      const next = prev[cand & CHAIN_MASK];
      if (next < 0 || next + 4 > len || hashAt(next) !== h) break;
      cand = next;
    }
    insert(ip);

    if (bestLen >= 4) {
      const matchExtra = bestLen - 4;
      const literalLength = ip - anchor;
      const tokenLow = matchExtra < 15 ? matchExtra : 15;
      emitLiteralCount(out, literalLength, tokenLow);
      for (let i = anchor; i < ip; i += 1) out.push(xml[i]);
      out.push(bestOff & 0xff, (bestOff >>> 8) & 0xff);
      if (matchExtra >= 15) {
        let extra = matchExtra - 15;
        while (extra >= 255) {
          out.push(255);
          extra -= 255;
        }
        out.push(extra);
      }
      const end = ip + bestLen;
      for (let p = ip + 1; p < end && p <= searchLimit; p += 1) insert(p);
      ip = end;
      anchor = ip;
    } else {
      ip += 1;
    }
  }

  // Final literals (at least 5 bytes by LZ4 block spec).
  const lastCount = len - anchor;
  emitLiteralCount(out, lastCount, 0);
  for (let i = anchor; i < len; i += 1) out.push(xml[i]);
  return Buffer.from(out);
}

/** Encoded GameInfo.xml Buffer -> decoded plain XML Buffer. */
export function decodeBuffer(data: Buffer): Buffer {
  const outer = decode0x79(data);
  if (outer.length >= 8 && outer.subarray(0, 4).equals(LZ4_MAGIC)) {
    const declared = outer.readUInt32LE(4);
    return decompressLz4Block(outer, declared);
  }
  // Some game versions use gzip/zlib inside the 0x79 layer (Python zlib.decompress(outer, 31)).
  return gunzipSync(outer);
}

/**
 * Plain XML Buffer -> encoded GameInfo.xml Buffer.
 *
 * `totalLength` must match the original file size because the game uses the
 * buffer length when validating the 0x79 hash.
 */
export function encodeBuffer(
  xml: Buffer,
  totalLength?: number,
  seed?: number,
): Buffer {
  const block = compressLz4Block(xml);
  const header = Buffer.allocUnsafe(8);
  LZ4_MAGIC.copy(header, 0);
  header.writeUInt32LE(xml.length, 4);
  const payload = Buffer.concat([header, block]);

  const finalLength = totalLength ?? payload.length + 8;
  if (payload.length + 8 > finalLength) {
    throw new Error(
      `Sikistirilmis veri ${payload.length + 8} bayt, ayrilan ${finalLength} bayta sigmiyor`,
    );
  }
  const enc = encode0x79(payload, seed, finalLength);
  return Buffer.concat([enc, Buffer.alloc(finalLength - enc.length)]);
}
