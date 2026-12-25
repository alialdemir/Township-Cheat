import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { describe, it } from 'node:test';
import { JwtService } from '../../infrastructure/auth/jwt.js';
import { AppError } from '../../shared/errors.js';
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
    '<Var name="money" v="100" t="i"/>' +
    '<Var name="moneyCash" v="50" t="i"/>' +
    '<Var name="GHash" v="0" t="i"/>' +
    '</Global></root>',
);

function makeServices() {
  const stored: UpsertUserInput[] = [];
  const profiles: UserProfile[] = [];
  const users = {
    async upsertProfile(input: UpsertUserInput): Promise<UserProfile> {
      stored.push(input);
      const profile: UserProfile = {
        ...input,
        id: 'user-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      profiles.push(profile);
      return profile;
    },
    async getById(): Promise<UserProfile> {
      return profiles[0];
    },
  } as unknown as UserService;

  const files: GameFileRecord[] = [];
  const gameFiles = {
    async store(input: { userId: string; cityId: string; gameId: string }) {
      const record = {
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
      };
      files.push(record);
      return record;
    },
  } as unknown as GameFileService;

  return { users, gameFiles, stored, files };
}

describe('AuthService', () => {
  const jwt = new JwtService('test-secret', '7d');
  const engine = new GameInfoXmlEngine();

  it('authenticates from encoded GameInfo.xml and returns minimal JWT', async () => {
    const { users, gameFiles, stored, files } = makeServices();
    const service = new AuthService(
      engine,
      users,
      gameFiles,
      (payload) => jwt.sign(payload),
      1024 * 1024,
    );
    const encoded = encodeBuffer(xml, 4096, 7);

    const session = await service.authenticateFromXml(Readable.from([encoded]), 'GameInfo.xml');
    assert.equal(stored.length, 1);
    assert.equal(files.length, 1);
    assert.equal(files[0].source, 'upload');
    assert.equal(session.gameFileId, 'file-1');
    assert.deepEqual(jwt.verify(session.token), {
      sub: 'user-1',
      cityId: 'city123',
      gameId: 'game456',
    });
    assert.deepEqual(await service.getSessionUser(jwt.verify(session.token)), session.user);
  });

  it('rejects non-xml file extensions', async () => {
    const { users, gameFiles } = makeServices();
    const service = new AuthService(engine, users, gameFiles, (p) => jwt.sign(p), 1024 * 1024);
    await assert.rejects(
      () => service.authenticateFromXml(Readable.from([Buffer.from('x')]), 'GameInfo.zip'),
      (err: unknown) => err instanceof AppError && err.code === 'INVALID_FILE_TYPE',
    );
  });

  it('rejects corrupt encoded content', async () => {
    const { users, gameFiles } = makeServices();
    const service = new AuthService(engine, users, gameFiles, (p) => jwt.sign(p), 1024 * 1024);
    await assert.rejects(
      () => service.authenticateFromXml(Readable.from([Buffer.alloc(64)]), 'GameInfo.xml'),
      (err: unknown) => err instanceof AppError && err.code === 'INVALID_XML_FILE',
    );
  });
});
