import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import type { Express } from 'express';
import { createApp } from '../../app.js';
import type { Container } from '../../container.js';
import { HttpCatalogService } from './catalog.service.js';

const realCatalog = readFileSync(
  '/Users/ali/Documents/GitHub/Township-Cheat/clients/apps/next/public/data/catalog.json',
  'utf8',
);

describe('catalog route', () => {
  let app: Express;
  let server: ReturnType<Express['listen']>;
  let baseUrl: string;

  before(async () => {
    const fetchImpl: typeof fetch = async () =>
      ({ ok: true, json: async () => JSON.parse(realCatalog) }) as Response;
    const container = {
      env: { nodeEnv: 'test' },
      catalog: new HttpCatalogService('http://localhost:3000/data/catalog.json', fetchImpl),
      auth: (_req: unknown, _res: unknown, next: () => void) => next(),
      authentication: {},
    } as unknown as Container;
    app = createApp(container);
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it('serves the same public catalog as the payment source of truth', async () => {
    const res = await fetch(`${baseUrl}/api/catalog`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { categories: { id: string; packages: { id: string }[] }[] };
    assert.deepEqual(body.categories.map((c) => c.id), ['gold', 'tcash']);
    assert.equal(body.categories[0].packages.length, 6);
    assert.equal(body.categories[1].packages.length, 6);
  });
});
