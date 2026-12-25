import { COLLECTIONS, type MongoConnection } from '../../infrastructure/database/mongo.js';
import type {
  CampaignRecord,
  CampaignRepository,
  CampaignUsageRecord,
  CampaignUsageRepository,
} from './campaign.types.js';

export class MongoCampaignRepository implements CampaignRepository {
  constructor(private readonly mongo: MongoConnection) {}

  private get collection() {
    return this.mongo.db.collection<CampaignRecord>(COLLECTIONS.campaigns);
  }

  async insert(record: CampaignRecord): Promise<CampaignRecord> {
    await this.collection.insertOne({ ...record });
    return record;
  }

  async findById(campaignId: string): Promise<CampaignRecord | null> {
    return this.collection.findOne({ campaignId });
  }

  async findByCode(code: string): Promise<CampaignRecord | null> {
    return this.collection.findOne({ code });
  }

  async list(): Promise<CampaignRecord[]> {
    return this.collection.find({}).sort({ createdAt: -1 }).toArray();
  }

  async update(campaignId: string, patch: Partial<CampaignRecord>): Promise<CampaignRecord | null> {
    const result = await this.collection.findOneAndUpdate(
      { campaignId },
      { $set: { ...patch, updatedAt: new Date() } },
      { returnDocument: 'after' },
    );
    return result ?? null;
  }

  async findActiveCandidates(now: Date, userId: string, clanId: string | null): Promise<CampaignRecord[]> {
    const or: Record<string, unknown>[] = [
      { type: 'GENERAL' },
      { type: 'USER', userId },
    ];
    if (clanId) {
      or.push({ type: 'CLAN', clanId });
    }
    return this.collection
      .find({
        active: true,
        startsAt: { $lte: now },
        endsAt: { $gte: now },
        // Automatic discounts only; coupon-coded campaigns are applied explicitly.
        $and: [{ $or: [{ code: null }, { code: { $exists: false } }] }],
        $or: or,
      })
      .sort({ discountRate: -1, createdAt: 1 })
      .toArray();
  }

  async reserveSlot(campaignId: string, now: Date): Promise<CampaignRecord | null> {
    // Atomic limit+window guard: only increments when still eligible.
    const result = await this.collection.findOneAndUpdate(
      {
        campaignId,
        active: true,
        startsAt: { $lte: now },
        endsAt: { $gte: now },
        $expr: { $lt: ['$usedCount', '$usageLimit'] },
      },
      { $inc: { usedCount: 1 }, $set: { updatedAt: now } },
      { returnDocument: 'after' },
    );
    return result ?? null;
  }

  async releaseSlot(campaignId: string): Promise<void> {
    await this.collection.updateOne(
      { campaignId, usedCount: { $gt: 0 } },
      { $inc: { usedCount: -1 }, $set: { updatedAt: new Date() } },
    );
  }
}

export class MongoCampaignUsageRepository implements CampaignUsageRepository {
  constructor(private readonly mongo: MongoConnection) {}

  private get collection() {
    return this.mongo.db.collection<CampaignUsageRecord>(COLLECTIONS.campaignUsages);
  }

  async insert(record: CampaignUsageRecord): Promise<CampaignUsageRecord> {
    await this.collection.insertOne({ ...record });
    return record;
  }

  async findByCampaignAndUser(campaignId: string, userId: string): Promise<CampaignUsageRecord | null> {
    return this.collection.findOne({ campaignId, userId });
  }

  async markRedeemed(campaignId: string, userId: string, paymentId: string): Promise<void> {
    await this.collection.updateOne(
      { campaignId, userId, paymentId },
      { $set: { status: 'REDEEMED', updatedAt: new Date() } },
    );
  }

  async release(campaignId: string, userId: string, paymentId: string): Promise<void> {
    await this.collection.updateOne(
      { campaignId, userId, paymentId, status: 'RESERVED' },
      { $set: { status: 'RELEASED', updatedAt: new Date() } },
    );
  }

  async listByCampaign(campaignId: string): Promise<CampaignUsageRecord[]> {
    return this.collection.find({ campaignId }).sort({ createdAt: -1 }).toArray();
  }

  async findRedeemedByPayment(paymentId: string): Promise<CampaignUsageRecord | null> {
    return this.collection.findOne({ paymentId, status: 'REDEEMED' });
  }
}
