import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { forbidden } from '../../shared/errors.js';
import { HttpCatalogService } from '../catalog/catalog.service.js';
import type { GameFileService } from '../game-files/game-file.service.js';
import type { GameFileRecord } from '../game-files/game-file.types.js';
import type {
  TransactionRecord,
  TransactionRepository,
  TransactionStep,
} from '../transactions/transaction.types.js';
import type { XmlUpdateOutcome, XmlUpdateProcessor } from '../xml/xml-update.processor.js';
import type { PaymentGateway, PaymentGatewayRequest } from './payment-gateway.js';
import { OrderPaymentService } from './payment.service.js';
import type { OrderStatus, PaymentRecord, PaymentRepository } from './payment.types.js';

const realCatalog = readFileSync(
  '/Users/ali/Documents/GitHub/Township-Cheat/clients/apps/next/public/data/catalog.json',
  'utf8',
);

const gameFile: GameFileRecord = {
  fileId: 'file-1',
  userId: 'user-1',
  cityId: 'city-1',
  gameId: 'game-1',
  gridFsId: null as never,
  filename: 'GameInfo.xml',
  size: 4096,
  hash: 'hash',
  version: 1,
  source: 'upload',
  paymentId: null,
  createdAt: new Date('2026-01-01T00:00:00Z'),
};

class MemoryPayments implements PaymentRepository {
  readonly rows: PaymentRecord[] = [];
  async insert(record: PaymentRecord) { this.rows.push({ ...record }); return record; }
  async findById(paymentId: string) { return this.rows.find((r) => r.paymentId === paymentId) ?? null; }
  async findByIdempotencyKey(key: string) { return this.rows.find((r) => r.idempotencyKey === key) ?? null; }
  async findByOrder(userId: string, gameFileId: string, packageId: string) {
    return this.rows.filter((r) => r.userId === userId && r.gameFileId === gameFileId && r.packageId === packageId);
  }
  async findByUser(userId: string) { return this.rows.filter((r) => r.userId === userId); }
  async updateStatus(paymentId: string, status: OrderStatus, patch = {}) {
    const row = this.rows.find((r) => r.paymentId === paymentId);
    if (row) Object.assign(row, { status, updatedAt: new Date(), ...patch });
  }
}

class MemoryTransactions implements TransactionRepository {
  readonly rows: TransactionRecord[] = [];
  async insert(record: TransactionRecord) { this.rows.push({ ...record, steps: [...record.steps] }); return record; }
  async findById(transactionId: string) { return this.rows.find((r) => r.transactionId === transactionId) ?? null; }
  async findByUser(userId: string) { return this.rows.filter((r) => r.userId === userId); }
  async appendStep(transactionId: string, step: TransactionStep) {
    const row = this.rows.find((r) => r.transactionId === transactionId);
    if (row) { row.steps.push(step); row.status = step.status; row.updatedAt = new Date(); }
  }
  async setTargetGameFile(transactionId: string, fileId: string) {
    const row = this.rows.find((r) => r.transactionId === transactionId);
    if (row) { row.targetGameFileId = fileId; row.updatedAt = new Date(); }
  }
}

function setup(gateway: PaymentGateway, xmlProcessor?: XmlUpdateProcessor) {
  const payments = new MemoryPayments();
  const transactions = new MemoryTransactions();
  const catalog = new HttpCatalogService('http://localhost:3000/data/catalog.json', async () =>
    ({ ok: true, json: async () => JSON.parse(realCatalog) }) as Response,
  );
  const gameFiles = {
    getOwned: async (fileId: string, userId: string) => {
      if (fileId !== gameFile.fileId || userId !== gameFile.userId) throw forbidden();
      return gameFile;
    },
  } as unknown as GameFileService;

  const processor: XmlUpdateProcessor = xmlProcessor ?? {
    update: async () => ({
      targetGameFileId: 'new-file-1',
      downloadUrl: '/api/game-files/new-file-1/download',
      before: { gold: 100, tcash: 200, ghash: 0 },
      after: { gold: 10600, tcash: 200, ghash: 0 },
    }),
  };
  const service = new OrderPaymentService(
    payments, transactions, catalog, gameFiles, gateway, processor, null, null,
  );
  const input = {
    userId: 'user-1',
    cityId: 'city-1',
    gameId: 'game-1',
    packageId: 'gold-1',
    gameFileId: 'file-1',
  };
  return { service, payments, transactions, input };
}

describe('OrderPaymentService', () => {
  it('records status steps and resolves backend-only amount/price/planCode', async () => {
    const requests: PaymentGatewayRequest[] = [];
    const { service, payments, transactions, input } = setup({
      charge: async (req) => {
        requests.push(req);
        return { succeeded: true, providerReference: 'prov-1' };
      },
    });

    const payment = await service.initiate(input);
    assert.equal(payment.status, 'COMPLETED');
    assert.equal(payment.amount, 10500); // 10000 + 500 bonus
    assert.equal(payment.price, 9.99);
    assert.equal(payment.providerReference, 'prov-1');
    assert.equal(payment.targetGameFileId, 'new-file-1');
    assert.equal(payment.downloadUrl, '/api/game-files/new-file-1/download');
    assert.deepEqual(payment.currencyAfter, { gold: 10600, tcash: 200, ghash: 0 });
    assert.equal(payments.rows[0].planCode, 'gold-1');
    assert.deepEqual(transactions.rows[0].steps.map((s) => s.status), [
      'PENDING',
      'PAYMENT_PROCESSING',
      'PAYMENT_SUCCEEDED',
      'XML_PROCESSING',
      'COMPLETED',
    ]);
    assert.equal(transactions.rows[0].targetGameFileId, 'new-file-1');
    assert.equal(requests.length, 1);
    assert.equal(requests[0].planCode, 'gold-1');
    assert.deepEqual(requests[0].idempotencyKey, payments.rows[0].idempotencyKey);
    assert.equal('cardNumber' in requests[0], false);
  });

  it('never charges twice for a duplicate order submission', async () => {
    let charges = 0;
    const { service, input } = setup({
      charge: async () => {
        charges += 1;
        return { succeeded: true, providerReference: 'prov-1' };
      },
    });

    const first = await service.initiate(input);
    const second = await service.initiate(input);
    assert.equal(charges, 1);
    assert.equal(second.paymentId, first.paymentId);
    assert.equal(second.status, 'COMPLETED');
    assert.equal(second.targetGameFileId, first.targetGameFileId);
  });

  it('keeps failed payments in history and allows a new attempt with a distinct key', async () => {
    let charges = 0;
    const { service, payments, input } = setup({
      charge: async () => {
        charges += 1;
        return charges === 1
          ? { succeeded: false, reason: 'PAYMENT_DECLINED' }
          : { succeeded: true, providerReference: 'prov-2' };
      },
    });

    const failed = await service.initiate(input);
    assert.equal(failed.status, 'FAILED');
    assert.equal(failed.failureReason, 'PAYMENT_DECLINED');
    assert.equal((await service.listByUser('user-1')).length, 1);

    const retry = await service.initiate(input);
    assert.equal(retry.status, 'COMPLETED');
    assert.equal(charges, 2);
    assert.notEqual(retry.paymentId, failed.paymentId);
    assert.notEqual(payments.rows[1].idempotencyKey, payments.rows[0].idempotencyKey);
    assert.equal((await service.listByUser('user-1')).length, 2);
  });

  it('keeps payment captured and allows XML retry without a second charge', async () => {
    let charges = 0;
    let xmlAttempts = 0;
    const { service, input } = setup(
      {
        charge: async () => {
          charges += 1;
          return { succeeded: true, providerReference: 'prov-1' };
        },
      },
      {
        update: async () => {
          xmlAttempts += 1;
          if (xmlAttempts === 1) throw new Error('temporary xml error');
          return {
            targetGameFileId: 'new-file-2',
            downloadUrl: '/api/game-files/new-file-2/download',
            before: { gold: 100, tcash: 200, ghash: 0 },
            after: { gold: 10600, tcash: 200, ghash: 0 },
          };
        },
      },
    );

    const first = await service.initiate(input);
    assert.equal(first.status, 'PAYMENT_SUCCEEDED');
    assert.equal(first.failureReason, 'XML_PROCESSING_FAILED');
    assert.equal(first.downloadUrl, null);
    assert.equal(charges, 1);

    const retry = await service.initiate(input);
    assert.equal(retry.status, 'COMPLETED');
    assert.equal(retry.downloadUrl, '/api/game-files/new-file-2/download');
    assert.equal(charges, 1, 'XML retry must never charge the card again');
    assert.equal(xmlAttempts, 2);
  });

  it('does not charge when the file city/game does not match the session', async () => {
    let charges = 0;
    const { service, input } = setup({
      charge: async () => {
        charges += 1;
        return { succeeded: true, providerReference: 'prov' };
      },
    });
    await assert.rejects(
      () => service.initiate({ ...input, cityId: 'other-city' }),
      (err: unknown) => err instanceof Error && err.name === 'AppError',
    );
    assert.equal(charges, 0);
  });
});
