#!/usr/bin/env node
/**
 * Township (macOS) yerel GameInfo.xml para düzenleyici — TypeScript sürümü.
 * `python/township_currency.py` ile birebir aynı davranış; ek bağımlılık gerektirmez.
 *
 * Çalıştırma (Node 22.18+ / 23+ / 26 ile doğrudan, derleme gerekmez):
 *   node python/township_currency.ts --gold 2147483647 --cash 2147483647
 *
 * Derleyerek çalıştırma (eski Node için):
 *   npx tsc --target es2022 --module nodenext --moduleResolution nodenext --types node python/township_currency.ts
 *   node python/township_currency.js
 *
 * Codec: backend/src/modules/xml/ts-codec.ts (0x79 + LZ4) ile uyumlu.
 * GHash: backend/src/modules/xml/resource-updater.ts getGHash ile aynı.
 */

import {
  existsSync,
  readFileSync,
  renameSync,
  unlinkSync,
  writeFileSync,
  copyFileSync,
} from 'node:fs';
import { homedir } from 'node:os';
import { join, dirname, basename } from 'node:path';
import { spawnSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';

// --- 0x79 codec sabitleri ---------------------------------------------------
const M = 0x5bd1e995;
const R = 24;
const TABLE_SIZE = 0x2d7;
const LZ4_MAGIC = Buffer.from([0x04, 0x22, 0x4d, 0x18]);
const INT32_MIN = -(2 ** 31);
const INT32_MAX = 2 ** 31 - 1;
const DEFAULT_GAMEINFO = join(
  homedir(),
  'Library/Containers/com.playrix.township-mac/Data/Documents/GameInfo.xml',
);

const u8 = (v: number): number => v & 0xff;
const u32 = (v: number): number => v >>> 0;
const signed32 = (v: number): number => {
  const x = u32(v);
  return x >= 0x80000000 ? x - 0x100000000 : x;
};

function mmh2(data: Buffer, length: number, seed: number): number {
  let h = u32(seed ^ length);
  let i = 0;
  let remaining = length;
  while (remaining >= 4) {
    let k = u32(data.readUInt32LE(i));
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
  return h;
}

function getHashTable(length: number, seed: number): Buffer {
  const table = Buffer.alloc(TABLE_SIZE);
  let h = u32(seed);
  const key = Buffer.allocUnsafe(4);
  for (let i = 0; i < TABLE_SIZE; i += 4) {
    key.writeUInt32LE(h, 0);
    h = mmh2(key, 4, length);
    const count = Math.min(4, TABLE_SIZE - i);
    for (let j = 0; j < count; j++) table[i + j] = (h >>> (j * 8)) & 0xff;
  }
  return table;
}

export function decode0x79(data: Buffer): Buffer {
  if (data.length < 8 || data[0] !== 0x79) {
    throw new Error('0x79 başlığı bekleniyordu; dosya geçerli bir GameInfo.xml değil');
  }
  const hashLength = data.readUIntLE(1, 3);
  const hashSeed = data.readUInt32LE(4);
  const table = getHashTable(hashLength, u32(hashSeed + 4));

  const total = data.length;
  const size = u32((hashLength - (total ^ 0xc5eed)) ^ 0x396a8);
  if (size <= 0 || size > total - 8) {
    throw new Error(`Geçersiz çözülen boyut: ${size}`);
  }

  const out = Buffer.from(data.subarray(8, 8 + size));
  let j = 0;
  for (let i = 0; i < size; i++) {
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
  if (hashLength >= 1 << 24) throw new Error('hash_length 24 bite sığmıyor');
  const s = u32(seed);

  const out = Buffer.allocUnsafe(8 + size);
  out[0] = 0x79;
  out.writeUIntLE(hashLength, 1, 3);
  out.writeUInt32LE(s, 4);
  raw.copy(out, 8);

  const table = getHashTable(hashLength, u32(s + 4));
  let prev = 0;
  let j = 0;
  for (let i = 8; i < 8 + size; i++) {
    const curr = out[i];
    out[i] = u8(prev + (curr ^ table[j]));
    prev = curr;
    j = (j + 1) % TABLE_SIZE;
  }
  return out;
}

// --- LZ4 raw blok (saf TypeScript, bağımlılık yok) --------------------------
function lz4DecompressRaw(block: Buffer, declaredSize: number): Buffer {
  const dst: number[] = [];
  let ip = 0;
  const n = block.length;
  while (ip < n) {
    const token = block[ip++];
    let litLen = token >> 4;
    if (litLen === 15) {
      while (true) {
        if (ip >= n) throw new Error('LZ4 literal uzunluğu eksik');
        const b = block[ip++];
        litLen += b;
        if (b !== 255) break;
      }
    }
    if (ip + litLen > n) throw new Error('LZ4 literal verisi eksik');
    for (let k = 0; k < litLen; k++) dst.push(block[ip + k]);
    ip += litLen;
    if (ip === n) break;
    if (ip + 2 > n) throw new Error('LZ4 offset eksik');
    const offset = block[ip] | (block[ip + 1] << 8);
    ip += 2;
    if (offset === 0 || offset > dst.length) {
      throw new Error(`Geçersiz LZ4 offset: ${offset}`);
    }
    let matchLen = (token & 0x0f) + 4;
    if ((token & 0x0f) === 15) {
      while (true) {
        if (ip >= n) throw new Error('LZ4 match uzunluğu eksik');
        const b = block[ip++];
        matchLen += b;
        if (b !== 255) break;
      }
    }
    const start = dst.length - offset;
    for (let k = 0; k < matchLen; k++) dst.push(dst[start + k]);
  }
  const out = Buffer.from(dst);
  if (declaredSize && out.length !== declaredSize) {
    throw new Error(`LZ4 açılmış boyut uyuşmuyor: ${out.length} != ${declaredSize}`);
  }
  return out;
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

// backend/src/modules/xml/ts-codec.ts compressLz4Block ile aynı algoritma
const HASH_LOG = 16;
const HEAD_SIZE = 1 << HASH_LOG;
const CHAIN_BITS = 20;
const CHAIN_SIZE = 1 << CHAIN_BITS;
const CHAIN_MASK = CHAIN_SIZE - 1;
const MAX_SEARCH = 32;

function lz4CompressRaw(xml: Buffer): Buffer {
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
        if (
          bestLen < 8 &&
          cand + 8 <= ip &&
          ip + 8 <= matchLimit &&
          xml.readUInt32LE(cand + 4) === xml.readUInt32LE(ip + 4)
        ) {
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
      emitLiteralCount(out, literalLength, matchExtra < 15 ? matchExtra : 15);
      for (let i = anchor; i < ip; i++) out.push(xml[i]);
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
      for (let p = ip + 1; p < end && p <= searchLimit; p++) insert(p);
      ip = end;
      anchor = ip;
    } else {
      ip += 1;
    }
  }

  const lastCount = len - anchor;
  emitLiteralCount(out, lastCount, 0);
  for (let i = anchor; i < len; i++) out.push(xml[i]);
  return Buffer.from(out);
}

// --- Üst seviye codec -------------------------------------------------------
export function decodeBuffer(data: Buffer): Buffer {
  const outer = decode0x79(data);
  if (outer.length >= 8 && outer.subarray(0, 4).equals(LZ4_MAGIC)) {
    return lz4DecompressRaw(outer.subarray(8), outer.readUInt32LE(4));
  }
  return gunzipSync(outer); // bazı sürümlerde gzip iç katman
}

export function encodeBuffer(xml: Buffer, totalLength: number, seed?: number): Buffer {
  const s = seed ?? Math.floor(Math.random() * 0x100000000);
  const header = Buffer.allocUnsafe(8);
  LZ4_MAGIC.copy(header, 0);
  header.writeUInt32LE(xml.length, 4);
  const payload = Buffer.concat([header, lz4CompressRaw(xml)]);
  const enc = encode0x79(payload, s, totalLength);
  if (enc.length > totalLength) {
    throw new Error(
      `Sıkıştırılmış veri (${enc.length} bayt) orijinal dosya boyutuna (${totalLength} bayt) sığmıyor.`,
    );
  }
  return Buffer.concat([enc, Buffer.alloc(totalLength - enc.length)]);
}

// --- XML alan düzenleme -----------------------------------------------------
const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function getVar(xml: Buffer, name: string): number | null {
  const m = new RegExp(`<Var name="${escapeRegExp(name)}" v="(-?\\d+)"`).exec(
    xml.toString('latin1'),
  );
  return m ? Number(m[1]) : null;
}

export function setVar(
  xml: Buffer,
  name: string,
  value: number,
): { xml: Buffer; previous: number | null } {
  const text = xml.toString('latin1');
  const pat = new RegExp(`(<Var name="${escapeRegExp(name)}" v=")(-?\\d+)(")`);
  const m = pat.exec(text);
  if (!m) return { xml, previous: null };
  const previous = Number(m[2]);
  const updated =
    text.slice(0, m.index) + m[1] + String(value) + m[3] + text.slice(m.index + m[0].length);
  return { xml: Buffer.from(updated, 'latin1'), previous };
}

/** backend/src/modules/xml/resource-updater.ts getGHash ile aynı. */
export function getGHash(moneyCash: number): number {
  const h = M;
  const ha1 = u32(Math.imul(h, u32(moneyCash)));
  const v1 = u32(Math.imul(h, u32(ha1 ^ (ha1 >>> 24)))) ^ 0x81504308;
  const v13 = u32(Math.imul(h, u32(v1 ^ (v1 >>> 13))));
  const v2 = v13 ^ (v13 >>> 15);
  return signed32(v2);
}

function assertInt32(name: string, value: number): void {
  if (!Number.isSafeInteger(value) || value < INT32_MIN || value > INT32_MAX) {
    throw new Error(`${name} 32-bit sınırını aşıyor: ${value}`);
  }
}

function isGameRunning(): boolean {
  for (const args of [['-x', 'Township'], ['-f', 'com.playrix.township-mac']]) {
    const r = spawnSync('pgrep', args, { encoding: 'utf8' });
    if (r.status === 0 && r.stdout?.trim()) return true;
  }
  return false;
}

// --- CLI --------------------------------------------------------------------
interface CliArgs {
  file: string;
  gold?: number;
  cash?: number;
  addGold?: number;
  addCash?: number;
  decodeOnly: boolean;
  out?: string;
  noBackup: boolean;
}

function parseArgs(argv: string[]): CliArgs {
  const out: CliArgs = {
    file: DEFAULT_GAMEINFO,
    decodeOnly: false,
    noBackup: false,
  };
  const ints = new Set(['gold', 'cash', 'add-gold', 'add-cash']);
  const valueFlags = new Set(['file', 'out', 'gold', 'cash', 'add-gold', 'add-cash']);
  for (let i = 0; i < argv.length; i++) {
    const raw = argv[i];
    if (!raw.startsWith('--')) throw new Error(`Bilinmeyen argüman: ${raw}`);
    const [flag, inline] = raw.slice(2).split('=', 2);
    const value = valueFlags.has(flag) ? (inline ?? argv[++i]) : undefined;
    switch (flag) {
      case 'file':
        if (value === undefined) throw new Error('--file bir yol gerektirir');
        out.file = value;
        break;
      case 'out':
        if (value === undefined) throw new Error('--out bir yol gerektirir');
        out.out = value;
        break;
      case 'decode-only':
        out.decodeOnly = true;
        break;
      case 'no-backup':
        out.noBackup = true;
        break;
      case 'gold':
      case 'cash':
      case 'add-gold':
      case 'add-cash': {
        if (!ints.has(flag) || value === undefined || !/^-?\d+$/.test(value)) {
          throw new Error(`--${flag} tam sayı gerektirir`);
        }
        const n = Number(value);
        if (flag === 'gold') out.gold = n;
        else if (flag === 'cash') out.cash = n;
        else if (flag === 'add-gold') out.addGold = n;
        else out.addCash = n;
        break;
      }
      default:
        throw new Error(`Bilinmeyen argüman: --${flag}`);
    }
  }
  if (out.gold !== undefined && out.addGold !== undefined) {
    throw new Error('--gold ve --add-gold birlikte kullanılamaz');
  }
  if (out.cash !== undefined && out.addCash !== undefined) {
    throw new Error('--cash ve --add-cash birlikte kullanılamaz');
  }
  if (
    !out.decodeOnly &&
    [out.gold, out.cash, out.addGold, out.addCash].every((v) => v === undefined)
  ) {
    throw new Error('En az bir değer verin: --gold / --cash / --add-gold / --add-cash');
  }
  return out;
}

function main(argv: string[]): number {
  const args = parseArgs(argv);
  const path = args.file.startsWith('~/')
    ? join(homedir(), args.file.slice(2))
    : args.file;

  let raw: Buffer;
  try {
    raw = readFileSync(path);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'EACCES' ||
        (err as NodeJS.ErrnoException).code === 'EPERM') {
      console.error(
        `HATA: ${path} okunamadı (macOS izin kısıtı: Operation not permitted).\n` +
          'Çözüm: Sistem Ayarları > Gizlilik ve Güvenlik > Tam Disk Erişimi\n' +
          'üzerinden kullandığınız Terminal/iTerm uygulamasına izin verip terminali yeniden başlatın.\n' +
          'Alternatif: Dosyayı Finder ile masaüstüne kopyalayıp --file ile düzenleyin,\n' +
          'sonra Finder ile yerine geri kopyalayın.',
      );
      return 1;
    }
    throw err;
  }

  const xml = decodeBuffer(raw);

  if (args.decodeOnly) {
    const out = args.out ?? join(dirname(path), 'GameInfo.decoded.xml');
    writeFileSync(out, xml);
    console.log(`Çözüldü: ${out} (${xml.length} bayt XML)`);
    return 0;
  }

  if (isGameRunning()) {
    console.error('HATA: Township çalışıyor görünüyor. Önce oyunu tamamen kapatın.');
    return 1;
  }

  const gold = getVar(xml, 'money');
  const cash = getVar(xml, 'moneyCash');
  const ghash = getVar(xml, 'GHash');
  if (gold === null || cash === null || ghash === null) {
    console.error('HATA: money / moneyCash / GHash alanlarından biri bulunamadı.');
    return 1;
  }

  const newGold = args.gold ?? (args.addGold !== undefined ? gold + args.addGold : gold);
  const newCash = args.cash ?? (args.addCash !== undefined ? cash + args.addCash : cash);
  assertInt32('money', newGold);
  assertInt32('moneyCash', newCash);
  const newGhash = newCash !== cash ? getGHash(newCash) : ghash;

  let updated = xml;
  if (newGold !== gold) {
    const r = setVar(updated, 'money', newGold);
    if (r.previous === null) throw new Error('money alanı güncellenemedi');
    updated = r.xml;
  }
  if (newCash !== cash) {
    const r = setVar(updated, 'moneyCash', newCash);
    if (r.previous === null) throw new Error('moneyCash alanı güncellenemedi');
    updated = r.xml;
    const h = setVar(updated, 'GHash', newGhash);
    if (h.previous === null) throw new Error('GHash alanı güncellenemedi');
    updated = h.xml;
  }

  const encoded = encodeBuffer(updated, raw.length);
  if (encoded.length !== raw.length) throw new Error('Dosya boyutu korunamadı');

  if (!args.noBackup) {
    const backup = `${path}.bak`;
    if (!existsSync(backup)) copyFileSync(path, backup);
  }

  const tmp = join(dirname(path), `${basename(path)}.tmp`);
  try {
    writeFileSync(tmp, encoded);
    renameSync(tmp, path);
  } finally {
    if (existsSync(tmp)) unlinkSync(tmp);
  }

  console.log(`money     : ${gold} -> ${newGold}`);
  console.log(`moneyCash : ${cash} -> ${newCash}`);
  console.log(`GHash     : ${ghash} -> ${newGhash}`);
  console.log(`Dosya güncellendi: ${path} (${encoded.length} bayt, boyut korundu)`);
  return 0;
}

if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exitCode = 1;
  }
}
