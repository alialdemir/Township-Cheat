import { ObjectId } from 'mongodb';
import { COLLECTIONS, type MongoConnection } from '../../infrastructure/database/mongo.js';
import type { UpsertUserInput, UserProfile, UserRepository } from './user.types.js';

interface UserDocument extends UpsertUserInput {
  _id: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const toProfile = (doc: UserDocument): UserProfile => ({
  id: String(doc._id),
  cityId: doc.cityId,
  gameId: doc.gameId,
  townName: doc.townName,
  clanName: doc.clanName ?? null,
  clanId: doc.clanId ?? null,
  createdAt: doc.createdAt,
  updatedAt: doc.updatedAt,
});

export class MongoUserRepository implements UserRepository {
  constructor(private readonly mongo: MongoConnection) {}

  private get collection() {
    return this.mongo.db.collection<UserDocument>(COLLECTIONS.users);
  }

  async findById(id: string): Promise<UserProfile | null> {
    if (!ObjectId.isValid(id)) return null;
    const doc = await this.collection.findOne({ _id: new ObjectId(id) });
    return doc ? toProfile(doc) : null;
  }

  async findByCityAndGame(cityId: string, gameId: string): Promise<UserProfile | null> {
    const doc = await this.collection.findOne({ cityId, gameId });
    return doc ? toProfile(doc) : null;
  }

  async upsertProfile(input: UpsertUserInput): Promise<UserProfile> {
    const now = new Date();
    const result = await this.collection.findOneAndUpdate(
      { cityId: input.cityId, gameId: input.gameId },
      {
        $set: {
          townName: input.townName,
          clanName: input.clanName,
          clanId: input.clanId,
          updatedAt: now,
        },
        $setOnInsert: { cityId: input.cityId, gameId: input.gameId, createdAt: now },
      },
      { upsert: true, returnDocument: 'after' },
    );
    if (!result) throw new Error('Kullanici profili kaydedilemedi');
    return toProfile(result);
  }
}
