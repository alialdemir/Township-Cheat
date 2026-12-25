import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import type { LangueEduApiClient } from '../../infrastructure/langueedu/langueedu-api-client.js';
import { LangueEduPaymentGateway, verifyPaymentResponse } from './payment-gateway.js';

describe('verifyPaymentResponse', () => {
  it('accepts explicit backend-verified success and extracts provider reference', () => {
    assert.deepEqual(verifyPaymentResponse({ status: 'SUCCEEDED', paymentId: 'pay-1' }), {
      succeeded: true,
      providerReference: 'pay-1',
    });
    assert.deepEqual(verifyPaymentResponse({ data: { success: true, id: 'ref-2' } }), {
      succeeded: true,
      providerReference: 'ref-2',
    });
    assert.deepEqual(verifyPaymentResponse({ approved: true }), {
      succeeded: true,
      providerReference: null,
    });
  });

  it('rejects declines and ambiguous responses (never assumes success)', () => {
    assert.deepEqual(verifyPaymentResponse({ status: 'DECLINED' }), {
      succeeded: false,
      reason: 'PAYMENT_DECLINED',
    });
    assert.deepEqual(verifyPaymentResponse({}), { succeeded: false, reason: 'UNVERIFIED_RESPONSE' });
    assert.deepEqual(verifyPaymentResponse(null), { succeeded: false, reason: 'UNVERIFIED_RESPONSE' });
    assert.deepEqual(verifyPaymentResponse({ success: false }), {
      succeeded: false,
      reason: 'PAYMENT_DECLINED',
    });
  });
});

describe('LangueEduPaymentGateway', () => {
  it('sends only backend-computed fields to LangueEdu /api/Payments', async () => {
    let captured: unknown;
    const client = {
      post: async (_path: string, options: { body: unknown }) => {
        captured = options.body;
        return { status: 'SUCCEEDED', paymentId: 'provider-1' };
      },
    } as unknown as LangueEduApiClient;

    const gateway = new LangueEduPaymentGateway(client);
    const result = await gateway.charge({
      planCode: 'gold-1',
      idempotencyKey: 'key-1',
      paymentToken: 'tok_abc',
    });

    assert.deepEqual(captured, {
      planCode: 'gold-1',
      seatCount: 1,
      currency: null,
      idempotencyKey: 'key-1',
      paymentToken: 'tok_abc',
    });
    assert.deepEqual(result, { succeeded: true, providerReference: 'provider-1' });
  });

  it('maps transport errors to a sanitized service-unavailable result', async () => {
    const client = {
      post: async () => {
        throw new Error('SENSITIVE CARD DATA 4111111111111111');
      },
    } as unknown as LangueEduApiClient;

    const result = await new LangueEduPaymentGateway(client).charge({
      planCode: 'gold-1',
      idempotencyKey: 'key-1',
    });
    assert.deepEqual(result, { succeeded: false, reason: 'SERVICE_UNAVAILABLE' });
    assert.equal(JSON.stringify(result).includes('4111111111111111'), false);
  });
});
