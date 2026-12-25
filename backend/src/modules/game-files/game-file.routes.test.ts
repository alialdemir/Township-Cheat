import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { Readable } from 'node:stream';
import { after, before, describe, it } from 'node:test';
import type { Express } from 'express';
import { createApp } from '../../app.js';
import type { Container } from '../../container.js';
import { JwtService } from '../../infrastructure/auth/jwt.js';
import { requireAuth } from '../../infrastructure/auth/auth.middleware.js';
import { notFound } from '../../shared/errors.js';
import type { GameFileService } from './game-file.service.js';
import type { GameFileRecord } from './game-file.types.js';

const downloadContent = Buffer.from('<root><Global><Var name="money" v="10100" t="i"/></Global></root>');

const makeRecord = (fileId: string, userId: string, version: number, createdAt: Date): GameFileRecord => ({
  fileId,
  userId,
  cityId: 'city-1',
  gameId: 'game-1',
  gridFsId: { toHexString: () => 'internal-gridfs-id' } as never,
  filename: 'GameInfo.xml',
  size: downloadContent.length,
  hash: `hash-${version}`,
  version,
  source: 'upload',
  paymentId: null,
  createdAt,
});

describe('game-files routes (XML history)', () => {
  let app: Express;
  let server: ReturnType<Express['listen']>;
  let baseUrl: string;
  let tokenUser1: string;

  const records = [
    makeRecord('f1', 'user-1', 1, new Date('2026-01-01T00:00:00Z')),
    makeRecord('f2', 'user-1', 2, new Date('2026-01-02T00:00:00Z')),
    makeRecord('f3', 'user-2', 1, new Date('2026-01-03T00:00:00Z')),
  ];

  before(async () => {
    const jwt = new JwtService('history-test-secret', '1h');
    tokenUser1 = jwt.sign({ sub: 'user-1', cityId: 'city-1', gameId: 'game-1' });
    const gameFiles = {
      listByUser: async (userId: string) =>
        records.filter((r) => r.userId === userId).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()),
      getOwned: async (fileId: string, userId: string) => {
        if (fileId === 'f-missing-gridfs' && userId === 'user-1') {
          return makeRecord(fileId, userId, 3, new Date('2026-01-04T00:00:00Z'));
        }
        const found = records.find((r) => r.fileId === fileId && r.userId === userId);
        if (!found) throw notFound('Dosya bulunamadi');
        return found;
      },
      openOwnedDownload: async (fileId: string, userId: string) => {
        const found = records.find((r) => r.fileId === fileId && r.userId === userId);
        if (!found) throw notFound('Dosya bulunamadi');
        if (fileId === 'f-missing-gridfs') {
          const broken = new Readable({ read() {} });
          process.nextTick(() => broken.emit('error', Object.assign(new Error('missing'), { code: 26 })));
          return broken;
        }
        return Readable.from([downloadContent]);
      },
    } as unknown as GameFileService;

    const container = {
      env: { nodeEnv: 'test' },
      auth: requireAuth(jwt),
      gameFiles,
    } as unknown as Container;

    app = createApp(container);
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('lists only the authenticated user history, newest first, without GridFS ids', async () => {
    const res = await fetch(`${baseUrl}/api/game-files`, {
      headers: { authorization: `Bearer ${tokenUser1}` },
    });
    assert.equal(res.status, 200);
    const body = (await res.json()) as { files: Record<string, unknown>[] };
    assert.deepEqual(body.files.map((f) => f.fileId), ['f2', 'f1']);
    assert.deepEqual(body.files.map((f) => f.version), [2, 1]);
    assert.equal('gridFsId' in body.files[0], false);
  });

  it('returns details for an owned file and 404 for another user file', async () => {
    const auth = { authorization: `Bearer ${tokenUser1}` };
    const own = await fetch(`${baseUrl}/api/game-files/f1`, { headers: auth });
    assert.equal(own.status, 200);
    assert.equal(((await own.json()) as { file: { hash: string } }).file.hash, 'hash-1');

    const other = await fetch(`${baseUrl}/api/game-files/f3`, { headers: auth });
    assert.equal(other.status, 404);
  });

  it('requires JWT', async () => {
    const res = await fetch(`${baseUrl}/api/game-files`);
    assert.equal(res.status, 401);
    const download = await fetch(`${baseUrl}/api/game-files/f1/download`);
    assert.equal(download.status, 401);
  });

  it('streams an owned XML file with application/xml and attachment GameInfo.xml', async () => {
    const res = await fetch(`${baseUrl}/api/game-files/f1/download`, {
      headers: { authorization: `Bearer ${tokenUser1}` },
    });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'application/xml');
    assert.equal(res.headers.get('content-disposition'), 'attachment; filename="GameInfo.xml"');
    assert.equal(res.headers.get('cache-control'), 'private, no-store');
    assert.equal(Number(res.headers.get('content-length')), downloadContent.length);
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), downloadContent);
  });

  it('blocks another user download URL and maps missing GridFS content to 404', async () => {
    const auth = { authorization: `Bearer ${tokenUser1}` };
    const other = await fetch(`${baseUrl}/api/game-files/f3/download`, { headers: auth });
    assert.equal(other.status, 404);

    const missing = await fetch(`${baseUrl}/api/game-files/f-missing-gridfs/download`, { headers: auth });
    assert.equal(missing.status, 404);
  });
});
