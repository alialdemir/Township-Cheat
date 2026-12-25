import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { AppError } from '../../shared/errors.js';
import { HttpCatalogService, parseBonusAmount } from './catalog.service.js';

const realCatalog = readFileSync(
  '/Users/ali/Documents/GitHub/Township-Cheat/clients/apps/next/public/data/catalog.json',
  'utf8',
);

const jsonResponse = (body: string, ok = true): Response =>
  ({ ok, json: async () => JSON.parse(body) }) as Response;

const catalogService = (body = realCatalog, calls?: { count: number }) => {
  const fetchImpl: typeof fetch = async () => {
    if (calls) calls.count += 1;
    return jsonResponse(body);
  };
  return new HttpCatalogService('http://localhost:3000/data/catalog.json', fetchImpl);
};

describe('parseBonusAmount', () => {
  it('parses Turkish thousand separators and plain integers', () => {
    assert.equal(parseBonusAmount('+500 Bonus Altın', 'p'), 500);
    assert.equal(parseBonusAmount('+1.500 Bonus Altın', 'p'), 1500);
    assert.equal(parseBonusAmount('+75.000 Bonus Altın', 'p'), 75000);
    assert.equal(parseBonusAmount('+50.000 Bonus Nakit', 'p'), 50000);
    assert.equal(parseBonusAmount('', 'p'), 0);
    assert.equal(parseBonusAmount(undefined, 'p'), 0);
  });

  it('rejects unparseable or decimal bonus text', () => {
    assert.throws(() => parseBonusAmount('half off', 'p'), AppError);
    assert.throws(() => parseBonusAmount('+1.5 Bonus', 'p'), AppError);
    assert.throws(() => parseBonusAmount(500, 'p'), AppError);
  });
});

describe('HttpCatalogService', () => {
  it('loads the real catalog and resolves amounts, bonus and price from backend only', async () => {
    const service = catalogService();
    const gold = await service.resolvePurchase('gold-1');
    assert.equal(gold.category.id, 'gold');
    assert.equal(gold.package.amount, 10000);
    assert.equal(gold.bonusAmount, 500);
    assert.equal(gold.totalAmount, 10500);
    assert.equal(gold.price, 9.99);

    const gold2 = await service.resolvePurchase('gold-2');
    assert.equal(gold2.totalAmount, 26500);
    assert.equal(gold2.price, 22.99);

    const cash6 = await service.resolvePurchase('cash-6');
    assert.equal(cash6.category.id, 'tcash');
    assert.equal(cash6.bonusAmount, 100000);
    assert.equal(cash6.totalAmount, 300000);
    assert.equal(cash6.price, 4999.99);
  });

  it('caches the catalog response', async () => {
    const calls = { count: 0 };
    const service = catalogService(realCatalog, calls);
    await service.getCatalog();
    await service.findPackage('gold-1');
    await service.resolvePurchase('cash-1');
    assert.equal(calls.count, 1);
  });

  it('rejects unknown package IDs with 400', async () => {
    await assert.rejects(
      () => catalogService().resolvePurchase('gold-999'),
      (err: unknown) => err instanceof AppError && err.statusCode === 400 && err.code === 'PACKAGE_NOT_FOUND',
    );
  });

  it('rejects invalid catalog shapes and duplicate package IDs with 502', async () => {
    const invalid = JSON.stringify({
      categories: [
        {
          id: 'gold',
          name: 'Altın',
          packages: [
            { id: 'p1', title: 'A', amount: 100, bonus: '', price: 10 },
            { id: 'p1', title: 'B', amount: 200, bonus: '', price: 20 },
          ],
        },
      ],
    });
    await assert.rejects(
      () => catalogService(invalid).getCatalog(),
      (err: unknown) => err instanceof AppError && err.statusCode === 502 && err.code === 'CATALOG_INVALID',
    );
  });

  it('maps catalog endpoint failures to 502 without exposing internals', async () => {
    const service = new HttpCatalogService('http://localhost:3000/data/catalog.json', async () => {
      throw new Error('ECONNREFUSED');
    });
    await assert.rejects(
      () => service.getCatalog(),
      (err: unknown) => err instanceof AppError && err.statusCode === 502 && err.code === 'CATALOG_UNAVAILABLE',
    );
  });
});
