import { createHash } from 'node:crypto';
import { randomUUID } from 'node:crypto';
import type { Readable } from 'node:stream';
import { ObjectId } from 'mongodb';
import { COLLECTIONS, type MongoConnection } from '../../infrastructure/database/mongo.js';
import { AppError } from '../../shared/errors.js';
import type {
  CreateGameFileInput,
  GameFileRecord,
  GameFileRepository,
} from './game-file.types.js';

type GameFileDocument = Omit<GameFileRecord, 'paymentId'> & { paymentId: string | null };

const toRecord = (doc: GameFileDocument): GameFileRecord => ({ ...doc });

/** Streams XML into GridFS while hashing and enforcing the size limit on the fly. */
export class GridFsGameFileRepository implements GameFileRepository {
  constructor(
    private readonly mongo: MongoConnection,
    private readonly maxUploadBytes: number,
  ) {}

  private get collection() {
    return this.mongo.db.collection<GameFileDocument>(COLLECTIONS.gameFiles);
  }

  async createFromStream(
    input: CreateGameFileInput,
    content: Readable,
  ): Promise<GameFileRecord> {
    const fileId = randomUUID();
    const hash = createHash('sha256');
    let bytes = 0;

    const upload = this.mongo.gridFs.openUploadStream('GameInfo.xml', {
      metadata: {
        contentType: 'application/xml',
        fileId,
        userId: input.userId,
        cityId: input.cityId,
        gameId: input.gameId,
        source: input.source,
        paymentId: input.paymentId ?? null,
      },
    });

    try {
      await new Promise<void>((resolve, reject) => {
        const fail = (err: Error): void => {
          content.unpipe(upload);
          upload.destroy();
          reject(err);
        };
        content.on('data', (chunk: Buffer) => {
          bytes += chunk.length;
          if (bytes > this.maxUploadBytes) {
            fail(new AppError(413, 'FILE_TOO_LARGE', 'Dosya boyutu 1 GB sinirini asiyor'));
            return;
          }
          hash.update(chunk);
        });
        content.on('error', fail);
        upload.on('error', reject);
        upload.on('finish', resolve);
        content.pipe(upload);
      });
    } catch (err) {
      try {
        await this.mongo.gridFs.delete(upload.id);
      } catch {
        // Ignore cleanup failures; the original upload error is more relevant.
      }
      throw err;
    }

    const contentHash = hash.digest('hex');
    // Immutable history: each version is a new GridFS object + new metadata row.
    // Retry on version race to keep (cityId, gameId, version) unique.
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const version =
        (await this.collection.countDocuments({ cityId: input.cityId, gameId: input.gameId })) + 1;
      const doc: GameFileDocument = {
        fileId,
        userId: input.userId,
        cityId: input.cityId,
        gameId: input.gameId,
        gridFsId: upload.id,
        filename: 'GameInfo.xml',
        size: bytes,
        hash: contentHash,
        version,
        source: input.source,
        paymentId: input.paymentId ?? null,
        createdAt: new Date(),
      };
      try {
        await this.collection.insertOne(doc);
        return toRecord(doc);
      } catch (err) {
        const isDuplicateVersion =
          typeof err === 'object' && err !== null && 'code' in err && err.code === 11000;
        if (!isDuplicateVersion || attempt === 2) {
          await this.mongo.gridFs.delete(upload.id).catch(() => undefined);
          throw err;
        }
      }
    }
    throw new Error('XML versiyonu kaydedilemedi');
  }

  async findById(fileId: string): Promise<GameFileRecord | null> {
    const doc = await this.collection.findOne({ fileId });
    return doc ? toRecord(doc) : null;
  }

  async listByUser(userId: string): Promise<GameFileRecord[]> {
    return this.collection.find({ userId }).sort({ createdAt: -1 }).toArray().then(
      (docs) => docs.map(toRecord),
    );
  }

  openDownloadStream(gridFsId: ObjectId): Readable {
    return this.mongo.gridFs.openDownloadStream(gridFsId);
  }
}
