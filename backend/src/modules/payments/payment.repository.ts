import { COLLECTIONS, type MongoConnection } from '../../infrastructure/database/mongo.js';
import type { OrderStatus, PaymentRecord, PaymentRepository } from './payment.types.js';

export class MongoPaymentRepository implements PaymentRepository {
  constructor(private readonly mongo: MongoConnection) {}

  private get collection() {
    return this.mongo.db.collection<PaymentRecord>(COLLECTIONS.payments);
  }

  async insert(record: PaymentRecord): Promise<PaymentRecord> {
    await this.collection.insertOne({ ...record });
    return record;
  }

  async findById(paymentId: string): Promise<PaymentRecord | null> {
    return this.collection.findOne({ paymentId });
  }

  async findByIdempotencyKey(key: string): Promise<PaymentRecord | null> {
    return this.collection.findOne({ idempotencyKey: key });
  }

  async findByOrder(userId: string, gameFileId: string, packageId: string): Promise<PaymentRecord[]> {
    return this.collection.find({ userId, gameFileId, packageId }).sort({ createdAt: 1 }).toArray();
  }

  async findByUser(userId: string): Promise<PaymentRecord[]> {
    return this.collection.find({ userId }).sort({ createdAt: -1 }).toArray();
  }

  async updateStatus(
    paymentId: string,
    status: OrderStatus,
    patch: Partial<Pick<PaymentRecord, 'providerReference' | 'failureReason'>> = {},
  ): Promise<void> {
    await this.collection.updateOne(
      { paymentId },
      { $set: { status, updatedAt: new Date(), ...patch } },
    );
  }
}
