import { COLLECTIONS, type MongoConnection } from '../../infrastructure/database/mongo.js';
import type { TransactionRecord, TransactionRepository, TransactionStep } from './transaction.types.js';

export class MongoTransactionRepository implements TransactionRepository {
  constructor(private readonly mongo: MongoConnection) {}

  private get collection() {
    return this.mongo.db.collection<TransactionRecord>(COLLECTIONS.transactions);
  }

  async insert(record: TransactionRecord): Promise<TransactionRecord> {
    await this.collection.insertOne({ ...record });
    return record;
  }

  async findById(transactionId: string): Promise<TransactionRecord | null> {
    return this.collection.findOne({ transactionId });
  }

  async findByUser(userId: string): Promise<TransactionRecord[]> {
    return this.collection.find({ userId }).sort({ createdAt: -1 }).toArray();
  }

  async appendStep(transactionId: string, step: TransactionStep): Promise<void> {
    await this.collection.updateOne(
      { transactionId },
      {
        $push: { steps: step },
        $set: { status: step.status, updatedAt: new Date() },
      },
    );
  }

  async setTargetGameFile(transactionId: string, fileId: string): Promise<void> {
    await this.collection.updateOne(
      { transactionId },
      { $set: { targetGameFileId: fileId, updatedAt: new Date() } },
    );
  }
}
