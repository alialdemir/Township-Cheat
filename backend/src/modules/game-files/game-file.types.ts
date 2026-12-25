import type { Readable } from 'node:stream';
import type { ObjectId } from 'mongodb';

export type GameFileSource = 'upload' | 'purchase';

export interface GameFileRecord {
  fileId: string;
  userId: string;
  cityId: string;
  gameId: string;
  gridFsId: ObjectId;
  filename: string;
  size: number;
  hash: string;
  /** Sequential version per cityId+gameId, starting at 1. */
  version: number;
  source: GameFileSource;
  paymentId: string | null;
  createdAt: Date;
}

/** API DTO: never exposes internal GridFS ObjectId. */
export interface PublicGameFile {
  fileId: string;
  cityId: string;
  gameId: string;
  filename: string;
  size: number;
  hash: string;
  version: number;
  source: GameFileSource;
  paymentId: string | null;
  createdAt: Date;
}

export function toPublicGameFile(record: GameFileRecord): PublicGameFile {
  return {
    fileId: record.fileId,
    cityId: record.cityId,
    gameId: record.gameId,
    filename: record.filename,
    size: record.size,
    hash: record.hash,
    version: record.version,
    source: record.source,
    paymentId: record.paymentId,
    createdAt: record.createdAt,
  };
}

export interface CreateGameFileInput {
  userId: string;
  cityId: string;
  gameId: string;
  source: GameFileSource;
  paymentId?: string | null;
}

export interface GameFileRepository {
  createFromStream(input: CreateGameFileInput, content: Readable): Promise<GameFileRecord>;
  findById(fileId: string): Promise<GameFileRecord | null>;
  listByUser(userId: string): Promise<GameFileRecord[]>;
  openDownloadStream(gridFsId: ObjectId): Readable;
}
