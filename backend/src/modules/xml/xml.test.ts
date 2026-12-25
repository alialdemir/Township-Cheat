import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { describe, it } from 'node:test';
import { decode0x79, decodeBuffer, encode0x79, encodeBuffer } from './ts-codec.js';
import { applyResourceDelta, getGHash, getVar, readCurrency } from './resource-updater.js';

const sampleXml = Buffer.from(
  '<root><Global><Var name="cityId" v="abc123"/>' +
    '<Var name="gameId" v="game-1"/>' +
    '<Var name="townName" v="Test Town"/>' +
    '<Var name="money" v="100" t="i"/>' +
    '<Var name="moneyCash" v="200" t="i"/>' +
    '<Var name="GHash" v="0" t="i"/>' +
    '</Global></root>',
);

describe('ts-codec', () => {
  it('0x79 encode/decode round-trips with fixed seed and total length', () => {
    const raw = Buffer.from('<root><Var name="money" v="10100"/></root>');
    const totalLength = raw.length + 8 + 137;
    const enc = encode0x79(raw, 123456789, totalLength);
    assert.equal(enc.length, raw.length + 8);
    assert.equal(enc[0], 0x79);
    // The game's 0x79 hash depends on the full padded file size.
    const padded = Buffer.concat([enc, Buffer.alloc(totalLength - enc.length)]);
    assert.deepEqual(decode0x79(padded), raw);
  });

  it('rejects invalid 0x79 header', () => {
    assert.throws(() => decode0x79(Buffer.alloc(16)), /0x79/);
  });

  it('round-trips LZ4-encoded GameInfo buffer at fixed file size', () => {
    const encoded = encodeBuffer(sampleXml, 4096, 42);
    assert.equal(encoded.length, 4096);
    assert.ok(decodeBuffer(encoded).equals(sampleXml));
  });

  it('decodes gzip payload inside 0x79 wrapper', () => {
    const raw = encode0x79(gzipSync(sampleXml), 42, gzipSync(sampleXml).length + 8);
    assert.ok(decodeBuffer(raw).equals(sampleXml));
  });

  it('throws when compressed payload does not fit the original size', () => {
    assert.throws(
      () => encodeBuffer(sampleXml, 16, 42),
      /sigmiyor/,
    );
  });
});

describe('resource-updater', () => {
  it('adds gold and T-Cash to existing values and recomputes GHash only for T-Cash', () => {
    const { xml, before, after } = applyResourceDelta(sampleXml, { gold: 10000, tcash: 5000 });
    assert.deepEqual(before, {
      gold: 100,
      tcash: 200,
      ghash: 0,
    });
    assert.equal(getVar(xml, 'money'), 10100);
    assert.equal(getVar(xml, 'moneyCash'), 5200);
    assert.equal(getVar(xml, 'GHash'), getGHash(5200));
    assert.deepEqual(after, {
      gold: 10100,
      tcash: 5200,
      ghash: getGHash(5200),
    });
    assert.deepEqual(readCurrency(xml), after);
    assert.ok(xml.toString().includes('<Var name="money" v="10100" t="i"/>'));
  });

  it('keeps GHash untouched when only gold is added', () => {
    const { xml } = applyResourceDelta(sampleXml, { gold: 500 });
    assert.equal(getVar(xml, 'money'), 600);
    assert.equal(getVar(xml, 'moneyCash'), 200);
    assert.equal(getVar(xml, 'GHash'), 0);
  });

  it('rejects overflow beyond signed 32-bit and negative deltas', () => {
    assert.throws(() => applyResourceDelta(sampleXml, { gold: 2_147_483_647 }), /32-bit/);
    assert.throws(() => applyResourceDelta(sampleXml, { tcash: -1 }), /negatif/);
  });

  it('throws when mandatory currency fields are missing', () => {
    assert.throws(() => readCurrency(Buffer.from('<root/>')), /eksik/);
  });
});
