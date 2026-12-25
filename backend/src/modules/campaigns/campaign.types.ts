import type { PaymentRecord } from '../payments/payment.types.js';

export type CampaignType = 'CLAN' | 'USER' | 'GENERAL';

export interface CampaignRecord {
  campaignId: string;
  name: string;
  /** Optional user-entered coupon code. When set, discount applies only if the code is submitted. */
  code: string | null;
  type: CampaignType;
  discountRate: number; // percentage 0-100
  usageLimit: number;
  usedCount: number;
  startsAt: Date;
  endsAt: Date;
  active: boolean;
  description: string | null;
  clanId: string | null;
  userId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CampaignUsageRecord {
  campaignId: string;
  userId: string;
  paymentId: string;
  transactionId: string;
  status: 'RESERVED' | 'REDEEMED' | 'RELEASED';
  discountRate: number;
  originalPrice: number;
  discountAmount: number;
  discountedPrice: number;
  clanId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCampaignInput {
  name: string;
  code?: string | null;
  type: CampaignType;
  discountRate: number;
  usageLimit: number;
  startsAt: Date;
  endsAt: Date;
  active: boolean;
  description?: string | null;
  clanId?: string | null;
  userId?: string | null;
}

export interface UpdateCampaignInput extends Partial<CreateCampaignInput> {}

export interface CampaignWithStats extends CampaignRecord {
  remainingUses: number;
}

export interface CampaignUsageView extends CampaignUsageRecord {
  campaignName?: string;
}

export interface CampaignRepository {
  insert(record: CampaignRecord): Promise<CampaignRecord>;
  findById(campaignId: string): Promise<CampaignRecord | null>;
  findByCode(code: string): Promise<CampaignRecord | null>;
  list(): Promise<CampaignRecord[]>;
  update(campaignId: string, patch: Partial<CampaignRecord>): Promise<CampaignRecord | null>;
  findActiveCandidates(now: Date, userId: string, clanId: string | null): Promise<CampaignRecord[]>;
  /** Atomically reserve one usage slot if limit/date/active still allow. Returns updated campaign or null. */
  reserveSlot(campaignId: string, now: Date): Promise<CampaignRecord | null>;
  /** Release a previously reserved slot (compensation on payment failure). */
  releaseSlot(campaignId: string): Promise<void>;
}

export interface CampaignUsageRepository {
  insert(record: CampaignUsageRecord): Promise<CampaignUsageRecord>;
  findByCampaignAndUser(campaignId: string, userId: string): Promise<CampaignUsageRecord | null>;
  markRedeemed(campaignId: string, userId: string, paymentId: string): Promise<void>;
  release(campaignId: string, userId: string, paymentId: string): Promise<void>;
  listByCampaign(campaignId: string): Promise<CampaignUsageRecord[]>;
  findRedeemedByPayment(paymentId: string): Promise<CampaignUsageRecord | null>;
}

export interface AppliedCampaign {
  campaignId: string;
  name: string;
  type: CampaignType;
  discountRate: number;
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
}

export interface CampaignService {
  create(input: CreateCampaignInput): Promise<CampaignWithStats>;
  list(): Promise<CampaignWithStats[]>;
  get(campaignId: string): Promise<CampaignWithStats>;
  update(campaignId: string, input: UpdateCampaignInput): Promise<CampaignWithStats>;
  deactivate(campaignId: string): Promise<CampaignWithStats>;
  listUsages(campaignId: string): Promise<CampaignUsageRecord[]>;
  /**
   * Select and reserve the best applicable campaign for this user.
   * Reservation is atomic and safe under concurrency; caller must finalize or release.
   */
  reserveForPayment(args: {
    userId: string;
    clanId: string | null;
    paymentId: string;
    transactionId: string;
    originalPrice: number;
    campaignCode?: string | null;
    now?: Date;
  }): Promise<AppliedCampaign | null>;
  finalizeReservation(args: { campaignId: string; userId: string; paymentId: string }): Promise<void>;
  releaseReservation(args: { campaignId: string; userId: string; paymentId: string }): Promise<void>;
}

export function toCampaignStats(record: CampaignRecord): CampaignWithStats {
  return { ...record, remainingUses: Math.max(0, record.usageLimit - record.usedCount) };
}

export function computeDiscountedPrice(originalPrice: number, discountRate: number): { discountAmount: number; finalPrice: number } {
  // Money rounded to cents; discountRate is percentage.
  const discountAmount = Math.round(originalPrice * discountRate) / 100;
  const finalPrice = Math.max(0, Math.round((originalPrice - discountAmount) * 100) / 100);
  return { discountAmount, finalPrice };
}
