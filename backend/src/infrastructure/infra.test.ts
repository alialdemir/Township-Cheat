import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { loadEnv } from '../config/env.js';
import { JwtService } from './auth/jwt.js';
import { AppError, unauthorized } from '../shared/errors.js';

const validEnv = {
  MONGODB_URI: 'mongodb://localhost:27017',
  MONGODB_DATABASE: 'township',
  JWT_SECRET: 'test-secret',
  CATALOG_URL: 'http://localhost:3000/data/catalog.json',
  LANGUEEDU_USERNAME: 'user',
  LANGUEEDU_PASSWORD: 'pass',
};

describe('config/env', () => {
  it('loads and normalizes required variables', () => {
    const env = loadEnv(validEnv);
    assert.equal(env.port, 4000);
    assert.equal(env.catalogUrl, 'http://localhost:3000/data/catalog.json');
    assert.equal(env.langueEdu.clientId, 'langueedu-web');
    assert.equal(env.maxUploadBytes, 1024 * 1024 * 1024);
  });

  it('rejects missing secrets', () => {
    assert.throws(() => loadEnv({ ...validEnv, JWT_SECRET: '' }), /JWT_SECRET/);
  });
});

describe('JwtService', () => {
  it('signs minimal claims and verifies them back', () => {
    const service = new JwtService('secret', '1h');
    const token = service.sign({ sub: 'user-1', cityId: 'city-1', gameId: 'game-1' });
    assert.deepEqual(service.verify(token), {
      sub: 'user-1',
      cityId: 'city-1',
      gameId: 'game-1',
    });
  });

  it('rejects tampered or invalid tokens with 401', () => {
    const service = new JwtService('secret', '1h');
    assert.throws(() => service.verify('not-a-jwt'), (err: unknown) =>
      err instanceof AppError && err.statusCode === 401);
    assert.throws(() => new JwtService('other', '1h').verify(
      service.sign({ sub: 'u', cityId: 'c', gameId: 'g' }),
    ), (err: unknown) => err instanceof AppError && err.statusCode === 401);
  });

  it('unauthorized helper produces 401', () => {
    assert.equal(unauthorized().statusCode, 401);
  });
});
