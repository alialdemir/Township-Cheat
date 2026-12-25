import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import type { Express } from 'express';
import { createApp } from '../../app.js';
import type { Container } from '../../container.js';
import { JwtService } from '../../infrastructure/auth/jwt.js';
import { requireAuth } from '../../infrastructure/auth/auth.middleware.js';
import type { GameFileService } from '../game-files/game-file.service.js';
import type { GameFileRecord } from '../game-files/game-file.types.js';
import type { UserService } from '../users/user.service.js';
import type { UserProfile, UpsertUserInput } from '../users/user.types.js';
import { encodeBuffer } from '../xml/ts-codec.js';
import { GameInfoXmlEngine } from '../xml/xml-engine.service.js';
import { AuthService } from './auth.service.js';

const xml = Buffer.from(
  '<root><Global>' +
    '<Var name="cityId" v="city123"/>' +
    '<Var name="gameId" v="game456"/>' +
    '<Var name="townName" v="Test Town"/>' +
    '<Var name="MyClanId" v=""/>' +
    '</Global></root>',
);

describe('auth routes', () => {
  let app: Express;
  let server: ReturnType<Express['listen']>;
  let baseUrl: string;

  before(async () => {
    const jwt = new JwtService('route-test-secret', '1h');
    const user: UserProfile = {
      id: 'user-1',
      cityId: 'city123',
      gameId: 'game456',
      townName: 'Test Town',
      clanName: null,
      clanId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const users = {
      upsertProfile: async (_input: UpsertUserInput) => user,
      getById: async () => user,
    } as unknown as UserService;
    const gameFiles = {
      store: async (input: { userId: string; cityId: string; gameId: string }) =>
        ({
          ...input,
          fileId: 'file-1',
          gridFsId: null as never,
          filename: 'GameInfo.xml',
          size: 1024,
          hash: 'hash',
          version: 1,
          source: 'upload' as const,
          paymentId: null,
          createdAt: new Date(),
        }) satisfies GameFileRecord,
    } as unknown as GameFileService;

    const container = {
      env: { nodeEnv: 'test' },
      auth: requireAuth(jwt),
      authentication: new AuthService(
        new GameInfoXmlEngine(),
        users,
        gameFiles,
        (payload) => jwt.sign(payload),
        1024 * 1024,
      ),
    } as unknown as Container;

    app = createApp(container);
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('POST /api/auth/game-file logs in and GET /api/auth/me returns profile', async () => {
    const encoded = encodeBuffer(xml, 4096, 7);
    const form = new FormData();
    form.set('file', new Blob([encoded]), 'GameInfo.xml');

    const login = await fetch(`${baseUrl}/api/auth/game-file`, { method: 'POST', body: form });
    assert.equal(login.status, 200);
    const session = (await login.json()) as { token: string; gameFileId: string; user: UserProfile };
    assert.equal(session.gameFileId, 'file-1');
    assert.equal(session.user.cityId, 'city123');

    const me = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { authorization: `Bearer ${session.token}` },
    });
    assert.equal(me.status, 200);
    assert.equal(((await me.json()) as { user: UserProfile }).user.gameId, 'game456');
  });

  it('rejects non-xml uploads and unauthenticated /me', async () => {
    const form = new FormData();
    form.set('file', new Blob([Buffer.from('zip-data')]), 'GameInfo.zip');
    const bad = await fetch(`${baseUrl}/api/auth/game-file`, { method: 'POST', body: form });
    assert.equal(bad.status, 400);

    const me = await fetch(`${baseUrl}/api/auth/me`);
    assert.equal(me.status, 401);
  });
});
