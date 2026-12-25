import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Readable } from 'node:stream';
import { describe, it } from 'node:test';
import { AppError } from '../../shared/errors.js';
import { HttpCatalogService } from '../catalog/catalog.service.js';
import type { GameFileService } from '../game-files/game-file.service.js';
import type { GameFileRecord } from '../game-files/game-file.types.js';
import { ResourceUpdaterRegistry } from '../resources/resource-updater-registry.js';
import { getGHash, getVar } from './resource-updater.js';
import { encodeBuffer } from './ts-codec.js';
import { GameInfoXmlEngine } from './xml-engine.service.js';
import { GridFsXmlUpdateProcessor } from './xml-update.processor.js';

// Real decoded GameInfo.xml (~1.67 MB) to verify byte-level preservation.
const realXml = readFileSync(
  '/Users/ali/Documents/GitHub/Township-Cheat/backend/docs/GameInfo.decoded.xml',
);
const realCatalog = readFileSync(
  '/Users/ali/Documents/GitHub/Township-Cheat/clients/apps/next/public/data/catalog.json',
  'utf8',
);
const originalEncoded = encodeBuffer(realXml, 400_000, 42);

const makeGameFiles = (encoded: Buffer) => {
  const stored: { input: Parameters<GameFileService['store']>[0]; buffer: Buffer }[] = [];
  const sourceFile: GameFileRecord = {
    fileId: 'source-file',
    userId: 'user-1',
    cityId: 'nQIbuEajZs',
    gameId: '04052025-161113-m34ReRpC',
    gridFsId: null as never,
    filename: 'GameInfo.xml',
    size: encoded.length,
    hash: 'src-hash',
    version: 1,
    source: 'upload',
    paymentId: null,
    createdAt: new Date(),
  };

  const gameFiles = {
    openOwnedDownload: async () => Readable.from([encoded]),
    store: async (input: Parameters<GameFileService['store']>[0], content: Readable) => {
      const chunks: Buffer[] = [];
      for await (const chunk of content) chunks.push(Buffer.from(chunk));
      const buffer = Buffer.concat(chunks);
      stored.push({ input, buffer });
      return {
        ...sourceFile,
        fileId: `purchase-file-${stored.length}`,
        gridFsId: null as never,
        size: buffer.length,
        version: stored.length + 1,
        source: 'purchase' as const,
        paymentId: input.paymentId ?? null,
      };
    },
  } as unknown as GameFileService;

  return { gameFiles, stored, sourceFile };
};

const catalog = new HttpCatalogService('http://localhost:3000/data/catalog.json', async () =>
  ({ ok: true, json: async () => JSON.parse(realCatalog) }) as Response,
);

describe('GridFsXmlUpdateProcessor (madde 8)', () => {
  const engine = new GameInfoXmlEngine();
  const updaters = new ResourceUpdaterRegistry();

  it('gold purchase: adds amount+bonus to money, keeps every other byte including tcash/GHash', async () => {
    const { gameFiles, stored } = makeGameFiles(originalEncoded);
    const purchase = await catalog.resolvePurchase('gold-1'); // 10000 + 500
    const processor = new GridFsXmlUpdateProcessor(gameFiles, engine, updaters, 1024 * 1024);

    const outcome = await processor.update({
      paymentId: 'pay-1',
      userId: 'user-1',
      cityId: 'nQIbuEajZs',
      gameId: '04052025-161113-m34ReRpC',
      gameFileId: 'source-file',
      categoryId: 'gold',
      purchase,
    });

    assert.equal(stored.length, 1);
    assert.equal(stored[0].input.source, 'purchase');
    assert.equal(stored[0].input.paymentId, 'pay-1');
    assert.equal(stored[0].buffer.length, originalEncoded.length, 'original file size must be preserved');
    assert.equal(outcome.targetGameFileId, 'purchase-file-1');
    assert.equal(outcome.downloadUrl, '/api/game-files/purchase-file-1/download');

    const beforeXml = engine.decode(originalEncoded);
    const afterXml = engine.decode(stored[0].buffer);
    assert.equal(afterXml.length, beforeXml.length);
    assert.equal(getVar(afterXml, 'money'), getVar(beforeXml, 'money')! + 10500);
    assert.equal(getVar(afterXml, 'moneyCash'), getVar(beforeXml, 'moneyCash'));
    assert.equal(getVar(afterXml, 'GHash'), getVar(beforeXml, 'GHash'));
    assert.equal(
      afterXml.toString('latin1'),
      beforeXml.toString('latin1').replace(`v="${getVar(beforeXml, 'money')}"`, `v="${getVar(afterXml, 'money')}"`),
      'only the money v attribute may change',
    );
    assert.deepEqual(outcome.before, {
      gold: getVar(beforeXml, 'money')!,
      tcash: getVar(beforeXml, 'moneyCash')!,
      ghash: getVar(beforeXml, 'GHash')!,
    });
    assert.equal(outcome.after.gold, outcome.before.gold + 10500);
  });

  it('tcash purchase: adds amount+bonus to moneyCash and recomputes GHash only', async () => {
    const { gameFiles, stored } = makeGameFiles(originalEncoded);
    const purchase = await catalog.resolvePurchase('cash-1'); // 2000 + 1000
    const processor = new GridFsXmlUpdateProcessor(gameFiles, engine, updaters, 1024 * 1024);

    await processor.update({
      paymentId: 'pay-2',
      userId: 'user-1',
      cityId: 'nQIbuEajZs',
      gameId: '04052025-161113-m34ReRpC',
      gameFileId: 'source-file',
      categoryId: 'tcash',
      purchase,
    });

    const beforeXml = engine.decode(originalEncoded);
    const afterXml = engine.decode(stored[0].buffer);
    assert.equal(getVar(afterXml, 'money'), getVar(beforeXml, 'money'));
    assert.equal(getVar(afterXml, 'moneyCash'), getVar(beforeXml, 'moneyCash')! + 3000);
    assert.equal(getVar(afterXml, 'GHash'), getGHash(getVar(afterXml, 'moneyCash')!));
  });

  it('fails safely without creating a new file when source content is corrupt', async () => {
    const { gameFiles, stored } = makeGameFiles(Buffer.alloc(64));
    const purchase = await catalog.resolvePurchase('gold-1');
    const processor = new GridFsXmlUpdateProcessor(gameFiles, engine, updaters, 1024 * 1024);

    await assert.rejects(
      () =>
        processor.update({
          paymentId: 'pay-3',
          userId: 'user-1',
          cityId: 'nQIbuEajZs',
          gameId: '04052025-161113-m34ReRpC',
          gameFileId: 'source-file',
          categoryId: 'gold',
          purchase,
        }),
      (err: unknown) => err instanceof AppError && err.statusCode === 500 && err.code === 'XML_PROCESSING_FAILED',
    );
    assert.equal(stored.length, 0);
  });
});
