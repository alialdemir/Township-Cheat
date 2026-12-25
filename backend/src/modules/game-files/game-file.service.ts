import type { Readable } from 'node:stream';
import { notFound } from '../../shared/errors.js';
import type {
  CreateGameFileInput,
  GameFileRecord,
  GameFileRepository,
} from './game-file.types.js';

/** Manages XML file history and GridFS access, independent of auth and payments. */
export class GameFileService {
  constructor(private readonly repository: GameFileRepository) {}

  async store(input: CreateGameFileInput, content: Readable): Promise<GameFileRecord> {
    return this.repository.createFromStream(input, content);
  }

  async listByUser(userId: string): Promise<GameFileRecord[]> {
    return this.repository.listByUser(userId);
  }

  /** Returns 404 both for unknown files and for files owned by another user. */
  async getOwned(fileId: string, userId: string): Promise<GameFileRecord> {
    const file = await this.repository.findById(fileId);
    if (!file || file.userId !== userId) throw notFound('Dosya bulunamadi');
    return file;
  }

  async openOwnedDownload(fileId: string, userId: string): Promise<Readable> {
    const file = await this.getOwned(fileId, userId);
    return this.repository.openDownloadStream(file.gridFsId);
  }
}
