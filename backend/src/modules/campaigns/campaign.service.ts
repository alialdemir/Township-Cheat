import { randomUUID } from 'node:crypto';
import { badRequest, conflict, notFound } from '../../shared/errors.js';
import type {
  AppliedCampaign,
  CampaignRecord,
  CampaignRepository,
  CampaignService,
  CampaignUsageRecord,
  CampaignUsageRepository,
  CampaignWithStats,
  CreateCampaignInput,
  UpdateCampaignInput,
} from './campaign.types.js';
import { computeDiscountedPrice, toCampaignStats } from './campaign.types.js';

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

function parseDate(value: unknown, field: string): Date {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const d = new Date(value);
    if (!Number.isNaN(d.getTime())) return d;
  }
  throw badRequest(`${field} gecersiz tarih`);
}

function normalizeRate(rate: unknown): number {
  if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0 || rate > 100) {
    throw badRequest('Indirim orani 0-100 arasinda olmali');
  }
  return Math.round(rate * 100) / 100;
}

function normalizeCode(code: unknown): string | null {
  if (code === undefined || code === null || code === '') return null;
  if (typeof code !== 'string') throw badRequest('Kupon kodu gecersiz');
  const normalized = code.trim().toUpperCase();
  if (!normalized) return null;
  if (!/^[A-Z0-9_-]{3,32}$/.test(normalized)) {
    throw badRequest('Kupon kodu 3-32 karakter olmali (A-Z, 0-9, _ , -)');
  }
  return normalized;
}

function normalizeLimit(limit: unknown): number {
  if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > 1_000_000) {
    throw badRequest('Kullanim limiti gecersiz');
  }
  return limit;
}

export function normalizeCampaignInput(input: CreateCampaignInput): Omit<CampaignRecord, 'campaignId' | 'usedCount' | 'createdAt' | 'updatedAt'> {
  if (!isNonEmptyString(input.name)) throw badRequest('Kampanya adi zorunlu');
  if (!['CLAN', 'USER', 'GENERAL'].includes(input.type)) throw badRequest('Indirim turu gecersiz');
  const startsAt = parseDate(input.startsAt, 'Baslangic tarihi');
  const endsAt = parseDate(input.endsAt, 'Bitis tarihi');
  if (endsAt <= startsAt) throw badRequest('Bitis tarihi baslangictan sonra olmali');

  const clanId = input.type === 'CLAN' ? (isNonEmptyString(input.clanId) ? input.clanId.trim() : null) : null;
  const userId = input.type === 'USER' ? (isNonEmptyString(input.userId) ? input.userId.trim() : null) : null;
  if (input.type === 'CLAN' && !clanId) throw badRequest('Klan kampanyasi icin clanId zorunlu');
  if (input.type === 'USER' && !userId) throw badRequest('Kullanici kampanyasi icin userId zorunlu');

  return {
    name: input.name.trim(),
    code: normalizeCode(input.code),
    type: input.type,
    discountRate: normalizeRate(input.discountRate),
    usageLimit: normalizeLimit(input.usageLimit),
    startsAt,
    endsAt,
    active: Boolean(input.active),
    description: isNonEmptyString(input.description) ? input.description.trim() : null,
    clanId,
    userId,
  };
}

export class DefaultCampaignService implements CampaignService {
  constructor(
    private readonly campaigns: CampaignRepository,
    private readonly usages: CampaignUsageRepository,
    private readonly now: () => Date = () => new Date(),
  ) {}

  async create(input: CreateCampaignInput): Promise<CampaignWithStats> {
    const normalized = normalizeCampaignInput(input);
    const ts = new Date(this.now());
    const record: CampaignRecord = {
      campaignId: randomUUID(),
      usedCount: 0,
      createdAt: ts,
      updatedAt: ts,
      ...normalized,
    };
    await this.campaigns.insert(record);
    return toCampaignStats(record);
  }

  async list(): Promise<CampaignWithStats[]> {
    const rows = await this.campaigns.list();
    return rows.map(toCampaignStats);
  }

  async get(campaignId: string): Promise<CampaignWithStats> {
    const row = await this.campaigns.findById(campaignId);
    if (!row) throw notFound('Kampanya bulunamadi');
    return toCampaignStats(row);
  }

  async update(campaignId: string, input: UpdateCampaignInput): Promise<CampaignWithStats> {
    const existing = await this.campaigns.findById(campaignId);
    if (!existing) throw notFound('Kampanya bulunamadi');
    const merged: CreateCampaignInput = {
      name: input.name ?? existing.name,
      code: input.code !== undefined ? input.code : existing.code,
      type: input.type ?? existing.type,
      discountRate: input.discountRate ?? existing.discountRate,
      usageLimit: input.usageLimit ?? existing.usageLimit,
      startsAt: input.startsAt ?? existing.startsAt,
      endsAt: input.endsAt ?? existing.endsAt,
      active: input.active ?? existing.active,
      description: input.description ?? existing.description,
      clanId: input.clanId ?? existing.clanId,
      userId: input.userId ?? existing.userId,
    };
    const normalized = normalizeCampaignInput(merged);
    if (normalized.usageLimit < existing.usedCount) {
      throw badRequest('Kullanim limiti mevcut kullanimin altina dusurulemez');
    }
    const updated = await this.campaigns.update(campaignId, { ...normalized });
    if (!updated) throw notFound('Kampanya bulunamadi');
    return toCampaignStats(updated);
  }

  async deactivate(campaignId: string): Promise<CampaignWithStats> {
    const updated = await this.campaigns.update(campaignId, { active: false });
    if (!updated) throw notFound('Kampanya bulunamadi');
    return toCampaignStats(updated);
  }

  async listUsages(campaignId: string): Promise<CampaignUsageRecord[]> {
    const campaign = await this.campaigns.findById(campaignId);
    if (!campaign) throw notFound('Kampanya bulunamadi');
    return this.usages.listByCampaign(campaignId);
  }

  async reserveForPayment(args: {
    userId: string;
    clanId: string | null;
    paymentId: string;
    transactionId: string;
    originalPrice: number;
    campaignCode?: string | null;
    now?: Date;
  }): Promise<AppliedCampaign | null> {
    const now = args.now ?? new Date(this.now());
    const normalizedCode = normalizeCode(args.campaignCode);

    // Coupon code path: only the explicitly entered campaign is considered.
    if (normalizedCode) {
      const campaign = await this.campaigns.findByCode(normalizedCode);
      if (!campaign) throw badRequest('Kupon kodu gecersiz', 'CAMPAIGN_CODE_INVALID');
      if (!campaign.active) throw badRequest('Kupon kodu aktif degil', 'CAMPAIGN_CODE_INACTIVE');
      if (campaign.startsAt > now || campaign.endsAt < now) {
        throw badRequest('Kupon kodu su an gecerli degil', 'CAMPAIGN_CODE_EXPIRED');
      }
      if (campaign.type === 'USER' && campaign.userId !== args.userId) {
        throw badRequest('Bu kupon kodu bu kullanici icin gecerli degil', 'CAMPAIGN_CODE_NOT_ELIGIBLE');
      }
      if (campaign.type === 'CLAN') {
        if (!args.clanId || campaign.clanId !== args.clanId) {
          throw badRequest('Bu kupon kodu bu klan icin gecerli degil', 'CAMPAIGN_CODE_NOT_ELIGIBLE');
        }
      }
      const prior = await this.usages.findByCampaignAndUser(campaign.campaignId, args.userId);
      if (prior && (prior.status === 'REDEEMED' || prior.status === 'RESERVED')) {
        throw badRequest('Bu kupon kodu zaten kullanildi', 'CAMPAIGN_CODE_ALREADY_USED');
      }
      const reserved = await this.campaigns.reserveSlot(campaign.campaignId, now);
      if (!reserved) throw badRequest('Kupon kodu kullanim limiti dolmus', 'CAMPAIGN_CODE_EXHAUSTED');

      const { discountAmount, finalPrice } = computeDiscountedPrice(args.originalPrice, reserved.discountRate);
      const usage: CampaignUsageRecord = {
        campaignId: reserved.campaignId,
        userId: args.userId,
        paymentId: args.paymentId,
        transactionId: args.transactionId,
        status: 'RESERVED',
        discountRate: reserved.discountRate,
        originalPrice: args.originalPrice,
        discountAmount,
        discountedPrice: finalPrice,
        clanId: args.clanId,
        createdAt: now,
        updatedAt: now,
      };
      try {
        await this.usages.insert(usage);
      } catch (err) {
        await this.campaigns.releaseSlot(reserved.campaignId);
        if (isDuplicateKey(err)) throw badRequest('Bu kupon kodu zaten kullanildi', 'CAMPAIGN_CODE_ALREADY_USED');
        throw err;
      }
      return {
        campaignId: reserved.campaignId,
        name: reserved.name,
        type: reserved.type,
        discountRate: reserved.discountRate,
        originalPrice: args.originalPrice,
        discountAmount,
        finalPrice,
      };
    }

    const candidates = (await this.campaigns.findActiveCandidates(now, args.userId, args.clanId))
      .filter((c) => !c.code); // safety: no auto-apply for coded campaigns

    // Pick the best discount; tie-breaker is earliest created (already sorted).
    for (const candidate of candidates) {
      // One use per user per campaign (DB unique index also enforces).
      const prior = await this.usages.findByCampaignAndUser(candidate.campaignId, args.userId);
      if (prior && (prior.status === 'REDEEMED' || prior.status === 'RESERVED')) {
        continue;
      }

      const reserved = await this.campaigns.reserveSlot(candidate.campaignId, now);
      if (!reserved) {
        continue; // limit/window raced out
      }

      const { discountAmount, finalPrice } = computeDiscountedPrice(args.originalPrice, reserved.discountRate);
      const usage: CampaignUsageRecord = {
        campaignId: candidate.campaignId,
        userId: args.userId,
        paymentId: args.paymentId,
        transactionId: args.transactionId,
        status: 'RESERVED',
        discountRate: reserved.discountRate,
        originalPrice: args.originalPrice,
        discountAmount,
        discountedPrice: finalPrice,
        clanId: args.clanId,
        createdAt: now,
        updatedAt: now,
      };

      try {
        await this.usages.insert(usage);
      } catch (err) {
        // Unique (campaignId,userId) race: compensate slot and try next candidate.
        await this.campaigns.releaseSlot(candidate.campaignId);
        if (isDuplicateKey(err)) continue;
        throw err;
      }

      return {
        campaignId: reserved.campaignId,
        name: reserved.name,
        type: reserved.type,
        discountRate: reserved.discountRate,
        originalPrice: args.originalPrice,
        discountAmount,
        finalPrice,
      };
    }

    return null;
  }

  async finalizeReservation(args: { campaignId: string; userId: string; paymentId: string }): Promise<void> {
    await this.usages.markRedeemed(args.campaignId, args.userId, args.paymentId);
  }

  async releaseReservation(args: { campaignId: string; userId: string; paymentId: string }): Promise<void> {
    const existing = await this.usages.findByCampaignAndUser(args.campaignId, args.userId);
    if (!existing || existing.paymentId !== args.paymentId || existing.status !== 'RESERVED') return;
    await this.usages.release(args.campaignId, args.userId, args.paymentId);
    await this.campaigns.releaseSlot(args.campaignId);
  }
}

function isDuplicateKey(err: unknown): boolean {
  return typeof err === 'object' && err !== null && (err as { code?: number }).code === 11000;
}
