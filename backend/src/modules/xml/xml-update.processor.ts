import { createReadStream } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AppError } from '../../shared/errors.js';
import { streamToFile } from '../../shared/stream.js';
import type { ResolvedPurchase } from '../catalog/catalog.types.js';
import type { GameFileService } from '../game-files/game-file.service.js';
import type { ResourceUpdaterRegistry } from '../resources/resource-updater-registry.js';
import type { CurrencyState } from './resource-updater.js';
import type { XmlEngine } from './xml-engine.service.js';

export interface XmlUpdateInput {
  paymentId: string;
  userId: string;
  cityId: string;
  gameId: string;
  gameFileId: string;
  categoryId: string;
  purchase: ResolvedPurchase;
}

export interface XmlUpdateOutcome {
  targetGameFileId: string;
  downloadUrl: string;
  before: CurrencyState;
  after: CurrencyState;
}

export interface XmlUpdateProcessor {
  update(input: XmlUpdateInput): Promise<XmlUpdateOutcome>;
}

/**
 * Post-payment XML chain (madde 8):
 *   GridFS download -> stream to temp -> 0x79/LZ4 decode -> category updater
 *   -> additive resource update -> re-encode at original size -> new GridFS file.
 *
 * Old files and history records are never modified or deleted.
 */
export class GridFsXmlUpdateProcessor implements XmlUpdateProcessor {
  constructor(
    private readonly gameFiles: GameFileService,
    private readonly xmlEngine: XmlEngine,
    private readonly resourceUpdaters: ResourceUpdaterRegistry,
    private readonly maxUploadBytes: number,
  ) {}

  async update(input: XmlUpdateInput): Promise<XmlUpdateOutcome> {
    const tempDir = await mkdtemp(join(tmpdir(), 'township-xml-update-'));
    const tempPath = join(tempDir, 'GameInfo.xml');
    try {
      const download = await this.gameFiles.openOwnedDownload(input.gameFileId, input.userId);
      await streamToFile(download, tempPath, this.maxUploadBytes);

      const encoded = await readFile(tempPath);
      const decoded = this.xmlEngine.decode(encoded);
      const updated = this.resourceUpdaters.applyPurchase(
        input.categoryId,
        decoded,
        input.purchase,
      );
      const reencoded = this.xmlEngine.encode(updated.xml, encoded.length);
      await writeFile(tempPath, reencoded);

      // Immutable history: new GridFS object + new version row, old file preserved.
      const newFile = await this.gameFiles.store(
        {
          userId: input.userId,
          cityId: input.cityId,
          gameId: input.gameId,
          source: 'purchase',
          paymentId: input.paymentId,
        },
        createReadStream(tempPath),
      );

      return {
        targetGameFileId: newFile.fileId,
        downloadUrl: `/api/game-files/${newFile.fileId}/download`,
        before: updated.before,
        after: updated.after,
      };
    } catch (err) {
      console.error(
        `[xml-update] paymentId=${input.paymentId} basarisiz:`,
        err instanceof Error ? err.message : 'bilinmeyen hata',
      );
      throw new AppError(500, 'XML_PROCESSING_FAILED', 'XML guncellenemedi');
    } finally {
      await rm(tempDir, { recursive: true, force: true });
    }
  }
}
