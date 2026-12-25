import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DefaultCampaignService } from './campaign.service.js';
import type { CampaignRecord, CampaignRepository, CampaignUsageRecord, CampaignUsageRepository } from './campaign.types.js';

class MemCampaignRepo implements CampaignRepository {
  rows: CampaignRecord[] = [];
  async insert(record: CampaignRecord) { this.rows.push({ ...record }); return record; }
  async findById(id: string) { return this.rows.find((r) => r.campaignId === id) ?? null; }
  async findByCode(code: string) { return this.rows.find((r) => r.code === code) ?? null; }
  async list() { return [...this.rows]; }
  async update(id: string, patch: Partial<CampaignRecord>) {
    const r = this.rows.find((x) => x.campaignId === id);
    if (!r) return null;
    Object.assign(r, patch, { updatedAt: new Date() });
    return { ...r };
  }
  async findActiveCandidates(now: Date, userId: string, clanId: string | null) {
    return this.rows.filter((r) => !r.code && r.active && r.startsAt <= now && r.endsAt >= now && (
      r.type === 'GENERAL' || (r.type === 'USER' && r.userId === userId) || (r.type === 'CLAN' && !!clanId && r.clanId === clanId)
    )).sort((a,b)=> b.discountRate - a.discountRate);
  }
  async reserveSlot(campaignId: string, now: Date) {
    const r = this.rows.find((x) => x.campaignId === campaignId);
    if (!r || !r.active || r.startsAt > now || r.endsAt < now || r.usedCount >= r.usageLimit) return null;
    r.usedCount += 1; r.updatedAt = now; return { ...r };
  }
  async releaseSlot(campaignId: string) {
    const r = this.rows.find((x) => x.campaignId === campaignId);
    if (r && r.usedCount > 0) r.usedCount -= 1;
  }
}

class MemUsageRepo implements CampaignUsageRepository {
  rows: CampaignUsageRecord[] = [];
  async insert(record: CampaignUsageRecord) {
    if (this.rows.some((r) => r.campaignId === record.campaignId && r.userId === record.userId)) {
      const err = new Error('dup') as Error & { code?: number }; err.code = 11000; throw err;
    }
    this.rows.push({ ...record }); return record;
  }
  async findByCampaignAndUser(campaignId: string, userId: string) {
    return this.rows.find((r) => r.campaignId === campaignId && r.userId === userId) ?? null;
  }
  async markRedeemed(campaignId: string, userId: string, paymentId: string) {
    const r = this.rows.find((x) => x.campaignId === campaignId && x.userId === userId && x.paymentId === paymentId);
    if (r) { r.status = 'REDEEMED'; r.updatedAt = new Date(); }
  }
  async release(campaignId: string, userId: string, paymentId: string) {
    const r = this.rows.find((x) => x.campaignId === campaignId && x.userId === userId && x.paymentId === paymentId && x.status === 'RESERVED');
    if (r) { r.status = 'RELEASED'; r.updatedAt = new Date(); }
  }
  async listByCampaign(campaignId: string) { return this.rows.filter((r) => r.campaignId === campaignId); }
  async findRedeemedByPayment(paymentId: string) { return this.rows.find((r) => r.paymentId === paymentId && r.status === 'REDEEMED') ?? null; }
}

function makeCampaign(overrides: Partial<CampaignRecord> = {}): CampaignRecord {
  const now = new Date('2026-01-01T00:00:00Z');
  return {
    campaignId: 'c1',
    name: 'Genel',
    code: null,
    type: 'GENERAL',
    discountRate: 20,
    usageLimit: 2,
    usedCount: 0,
    startsAt: new Date('2025-01-01T00:00:00Z'),
    endsAt: new Date('2027-01-01T00:00:00Z'),
    active: true,
    description: null,
    clanId: null,
    userId: null,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

describe('DefaultCampaignService', () => {
  it('reserves a general campaign and computes discounted price', async () => {
    const campaigns = new MemCampaignRepo();
    const usages = new MemUsageRepo();
    await campaigns.insert(makeCampaign());
    const svc = new DefaultCampaignService(campaigns, usages, () => new Date('2026-06-01T00:00:00Z'));

    const applied = await svc.reserveForPayment({
      userId: 'u1', clanId: null, paymentId: 'p1', transactionId: 't1', originalPrice: 100,
    });
    assert.ok(applied);
    assert.equal(applied.discountRate, 20);
    assert.equal(applied.finalPrice, 80);
    assert.equal(applied.discountAmount, 20);
    assert.equal(campaigns.rows[0].usedCount, 1);
    assert.equal(usages.rows[0].status, 'RESERVED');

    await svc.finalizeReservation({ campaignId: 'c1', userId: 'u1', paymentId: 'p1' });
    assert.equal(usages.rows[0].status, 'REDEEMED');
  });

  it('prevents same user from using same campaign twice (DB-level unique simulated)', async () => {
    const campaigns = new MemCampaignRepo();
    const usages = new MemUsageRepo();
    await campaigns.insert(makeCampaign({ usageLimit: 10 }));
    const svc = new DefaultCampaignService(campaigns, usages, () => new Date('2026-06-01T00:00:00Z'));

    const first = await svc.reserveForPayment({ userId: 'u1', clanId: null, paymentId: 'p1', transactionId: 't1', originalPrice: 100 });
    assert.ok(first);
    await svc.finalizeReservation({ campaignId: 'c1', userId: 'u1', paymentId: 'p1' });

    const second = await svc.reserveForPayment({ userId: 'u1', clanId: null, paymentId: 'p2', transactionId: 't2', originalPrice: 100 });
    assert.equal(second, null);
    assert.equal(campaigns.rows[0].usedCount, 1); // not incremented again
  });

  it('releases reservation on failed payment so slot is not consumed', async () => {
    const campaigns = new MemCampaignRepo();
    const usages = new MemUsageRepo();
    await campaigns.insert(makeCampaign({ usageLimit: 1 }));
    const svc = new DefaultCampaignService(campaigns, usages, () => new Date('2026-06-01T00:00:00Z'));

    const applied = await svc.reserveForPayment({ userId: 'u1', clanId: null, paymentId: 'p1', transactionId: 't1', originalPrice: 50 });
    assert.ok(applied);
    assert.equal(campaigns.rows[0].usedCount, 1);

    await svc.releaseReservation({ campaignId: 'c1', userId: 'u1', paymentId: 'p1' });
    assert.equal(campaigns.rows[0].usedCount, 0);
    assert.equal(usages.rows[0].status, 'RELEASED');

    // another user can now use it
    const applied2 = await svc.reserveForPayment({ userId: 'u2', clanId: null, paymentId: 'p2', transactionId: 't2', originalPrice: 50 });
    assert.ok(applied2);
  });

  it('applies clan campaign only to matching clan and respects limit', async () => {
    const campaigns = new MemCampaignRepo();
    const usages = new MemUsageRepo();
    await campaigns.insert(makeCampaign({ campaignId: 'clan1', type: 'CLAN', clanId: 'CLAN99', usageLimit: 1, discountRate: 15 }));
    const svc = new DefaultCampaignService(campaigns, usages, () => new Date('2026-06-01T00:00:00Z'));

    const noMatch = await svc.reserveForPayment({ userId: 'u1', clanId: 'OTHER', paymentId: 'p1', transactionId: 't1', originalPrice: 100 });
    assert.equal(noMatch, null);

    const match = await svc.reserveForPayment({ userId: 'u1', clanId: 'CLAN99', paymentId: 'p2', transactionId: 't2', originalPrice: 100 });
    assert.ok(match);
    assert.equal(match.finalPrice, 85);

    const overLimit = await svc.reserveForPayment({ userId: 'u2', clanId: 'CLAN99', paymentId: 'p3', transactionId: 't3', originalPrice: 100 });
    assert.equal(overLimit, null);
  });

  it('applies user-specific campaign only to that user', async () => {
    const campaigns = new MemCampaignRepo();
    const usages = new MemUsageRepo();
    await campaigns.insert(makeCampaign({ campaignId: 'u', type: 'USER', userId: 'special', discountRate: 10 }));
    const svc = new DefaultCampaignService(campaigns, usages, () => new Date('2026-06-01T00:00:00Z'));

    assert.equal(await svc.reserveForPayment({ userId: 'other', clanId: null, paymentId: 'p1', transactionId: 't1', originalPrice: 100 }), null);
    const ok = await svc.reserveForPayment({ userId: 'special', clanId: null, paymentId: 'p2', transactionId: 't2', originalPrice: 100 });
    assert.ok(ok);
    assert.equal(ok.finalPrice, 90);
  });
});
