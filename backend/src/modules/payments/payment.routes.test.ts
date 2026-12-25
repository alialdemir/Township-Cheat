import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import type { Express } from 'express';
import { createApp } from '../../app.js';
import type { Container } from '../../container.js';
import { JwtService } from '../../infrastructure/auth/jwt.js';
import { requireAuth } from '../../infrastructure/auth/auth.middleware.js';
import { AppError } from '../../shared/errors.js';
import type { PaymentService } from './payment.service.js';

const stubPayment = (packageId: string) => ({
  paymentId: 'pay-1',
  transactionId: 'tx-1',
  status: 'COMPLETED' as const,
  packageId,
  categoryId: 'gold',
  amount: 10500,
  price: 19.9,
  currency: null,
  gameFileId: 'file-1',
  targetGameFileId: 'new-file-1',
  downloadUrl: '/api/game-files/new-file-1/download',
  providerReference: 'prov-1',
  failureReason: null,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
});

describe('payment routes', () => {
  let app: Express;
  let server: ReturnType<Express['listen']>;
  let baseUrl: string;
  let token: string;
  const seenBodies: unknown[] = [];

  before(async () => {
    const jwt = new JwtService('payment-routes-secret', '1h');
    token = jwt.sign({ sub: 'user-1', cityId: 'city-1', gameId: 'game-1' });
    const payments = {
      initiate: async (input: { packageId: string }) => {
        seenBodies.push(input);
        return stubPayment(input.packageId);
      },
      listByUser: async () => [stubPayment('gold-1')],
      getOwned: async (id: string) => {
        if (id !== 'pay-1') throw new AppError(404, 'NOT_FOUND', 'Odeme bulunamadi');
        return stubPayment('gold-1');
      },
    } as unknown as PaymentService;

    const container = {
      env: { nodeEnv: 'test' },
      auth: requireAuth(jwt),
      authentication: {},
      catalog: {},
      gameFiles: {},
      payments,
    } as unknown as Container;

    app = createApp(container);
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  after(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  const post = (body: Record<string, unknown>) =>
    fetch(`${baseUrl}/api/payments`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
    });

  it('accepts only packageId + gameFileId (+ optional paymentToken)', async () => {
    const res = await post({ packageId: 'gold-1', gameFileId: 'file-1', paymentToken: 'tok_1' });
    assert.equal(res.status, 200);
    assert.equal(((await res.json()) as { payment: { amount: number } }).payment.amount, 10500);
  });

  it('rejects client-supplied amount, bonus, price, currency, planCode and raw card fields', async () => {
    const forbiddenPayloads = [
      { amount: 999999 },
      { bonus: 999999 },
      { price: 0.01 },
      { currency: 'USD' },
      { planCode: 'gold-1' },
      { xmlValue: 999999 },
      { cardNumber: '4111111111111111' },
      { cvc: '123' },
      { cardHolderName: 'A' },
      { expireYear: '2028' },
      { expireMonth: '12' },
    ];
    for (const extra of forbiddenPayloads) {
      const res = await post({ packageId: 'gold-1', gameFileId: 'file-1', ...extra });
      assert.equal(res.status, 400, `expected 400 for ${Object.keys(extra)[0]}`);
      const body = (await res.json()) as { error: { code: string } };
      assert.equal(body.error.code, 'FORBIDDEN_FIELD');
    }
    assert.equal(seenBodies.length, 1);
  });

  it('requires JWT and supports payment history', async () => {
    const unauth = await fetch(`${baseUrl}/api/payments`);
    assert.equal(unauth.status, 401);

    const list = await fetch(`${baseUrl}/api/payments`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(list.status, 200);
    assert.equal(((await list.json()) as { payments: unknown[] }).payments.length, 1);

    const detail = await fetch(`${baseUrl}/api/payments/pay-1`, {
      headers: { authorization: `Bearer ${token}` },
    });
    assert.equal(detail.status, 200);
  });
});
