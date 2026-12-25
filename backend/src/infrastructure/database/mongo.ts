import { Db, GridFSBucket, MongoClient } from 'mongodb';

export interface Collections {
  users: string;
  gameFiles: string;
  payments: string;
  transactions: string;
  campaigns: string;
  campaignUsages: string;
  gridFsBucket: string;
}

export const COLLECTIONS: Collections = {
  users: 'users',
  gameFiles: 'game_files',
  payments: 'payments',
  transactions: 'transactions',
  campaigns: 'campaigns',
  campaignUsages: 'campaign_usages',
  gridFsBucket: 'game_files_binary',
};

/** Owns the MongoDB connection, collection access and GridFS bucket. */
export class MongoConnection {
  private client: MongoClient | null = null;
  private database: Db | null = null;
  private bucket: GridFSBucket | null = null;

  constructor(
    private readonly uri: string,
    private readonly databaseName: string,
  ) {}

  async connect(): Promise<void> {
    if (this.client) return;
    this.client = new MongoClient(this.uri);
    await this.client.connect();
    this.database = this.client.db(this.databaseName);
    this.bucket = new GridFSBucket(this.database, { bucketName: COLLECTIONS.gridFsBucket });
    await this.createIndexes();
  }

  get db(): Db {
    if (!this.database) throw new Error('MongoDB baglantisi kurulmadi');
    return this.database;
  }

  get gridFs(): GridFSBucket {
    if (!this.bucket) throw new Error('MongoDB baglantisi kurulmadi');
    return this.bucket;
  }

  async close(): Promise<void> {
    await this.client?.close();
    this.client = null;
    this.database = null;
    this.bucket = null;
  }

  private async createIndexes(): Promise<void> {
    const db = this.db;
    await Promise.all([
      db.collection(COLLECTIONS.users).createIndex({ cityId: 1, gameId: 1 }, { unique: true }),
      db.collection(COLLECTIONS.gameFiles).createIndex({ cityId: 1, gameId: 1, createdAt: -1 }),
      db.collection(COLLECTIONS.gameFiles).createIndex(
        { cityId: 1, gameId: 1, version: 1 },
        { unique: true },
      ),
      db.collection(COLLECTIONS.gameFiles).createIndex({ fileId: 1 }, { unique: true }),
      db.collection(COLLECTIONS.payments).createIndex({ idempotencyKey: 1 }, { unique: true }),
      db.collection(COLLECTIONS.transactions).createIndex({ transactionId: 1 }, { unique: true }),
      db.collection(COLLECTIONS.transactions).createIndex({ status: 1, updatedAt: 1 }),
      db.collection(COLLECTIONS.campaigns).createIndex({ campaignId: 1 }, { unique: true }),
      db.collection(COLLECTIONS.campaigns).createIndex({ code: 1 }, { unique: true, sparse: true }),
      db.collection(COLLECTIONS.campaigns).createIndex({ type: 1, active: 1, startsAt: 1, endsAt: 1 }),
      db.collection(COLLECTIONS.campaigns).createIndex({ clanId: 1, active: 1 }),
      db.collection(COLLECTIONS.campaigns).createIndex({ userId: 1, active: 1 }),
      db.collection(COLLECTIONS.campaignUsages).createIndex({ campaignId: 1, userId: 1 }, { unique: true }),
      db.collection(COLLECTIONS.campaignUsages).createIndex({ campaignId: 1, createdAt: -1 }),
      db.collection(COLLECTIONS.campaignUsages).createIndex({ paymentId: 1 }),
    ]);
  }
}
