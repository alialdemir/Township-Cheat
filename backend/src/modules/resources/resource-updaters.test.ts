import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { ResolvedPurchase } from '../catalog/catalog.service.js';
import { AppError } from '../../shared/errors.js';
import { getGHash, getVar, readCurrency } from '../xml/resource-updater.js';
import { ResourceUpdaterRegistry } from './resource-updater-registry.js';

const sampleXml = Buffer.from(
  '<root><Global>' +
    '<Var name="money" v="100" t="i"/>' +
    '<Var name="moneyCash" v="200" t="i"/>' +
    '<Var name="GHash" v="0" t="i"/>' +
    '</Global></root>',
);

const purchase = (totalAmount: number): ResolvedPurchase => ({
  category: { id: 'gold', name: 'Altın', packages: [] },
  package: { id: 'p1', title: 'Test', amount: totalAmount, bonus: '', price: 10 },
  totalAmount,
  bonusAmount: 0,
  price: 10,
});

describe('IResourceUpdater strategies', () => {
  const registry = new ResourceUpdaterRegistry();

  it('gold strategy adds amount+bonus to money only', () => {
    const { xml, before, after } = registry.applyPurchase('gold', sampleXml, purchase(10500));
    assert.equal(getVar(xml, 'money'), 10600);
    assert.equal(getVar(xml, 'moneyCash'), 200);
    assert.equal(getVar(xml, 'GHash'), 0);
    assert.deepEqual(before, { gold: 100, tcash: 200, ghash: 0 });
    assert.deepEqual(after, { gold: 10600, tcash: 200, ghash: 0 });
  });

  it('tcash strategy adds amount+bonus to moneyCash and recomputes GHash', () => {
    const { xml, after } = registry.applyPurchase('tcash', sampleXml, purchase(5250));
    assert.equal(getVar(xml, 'money'), 100);
    assert.equal(getVar(xml, 'moneyCash'), 5450);
    assert.equal(getVar(xml, 'GHash'), getGHash(5450));
    assert.deepEqual(readCurrency(xml), after);
  });

  it('rejects categories without a registered strategy', () => {
    assert.throws(
      () => registry.get('energy'),
      (err: unknown) => err instanceof AppError && err.statusCode === 400 && err.code === 'UNSUPPORTED_CATEGORY',
    );
  });

  it('allows registering a new category without changing order/payment logic', () => {
    const custom = new ResourceUpdaterRegistry();
    custom.register({
      categoryId: 'energy',
      buildDelta: (p) => ({ gold: p.totalAmount * 2 }),
      apply: (xml, delta) => {
        const updated = Buffer.from(xml.toString().replace('v="100"', `v="${100 + (delta.gold ?? 0)}"`));
        return { xml: updated, before: readCurrency(xml), after: readCurrency(updated) };
      },
    });
    const { xml } = custom.applyPurchase('energy', sampleXml, purchase(50));
    assert.equal(getVar(xml, 'money'), 200);
  });
});
