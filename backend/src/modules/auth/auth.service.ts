import { createReadStream } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Readable } from 'node:stream';
import { badRequest, unauthorized } from '../../shared/errors.js';
import { streamToFile } from '../../shared/stream.js';
import type { AuthTokenPayload } from '../../infrastructure/auth/jwt.js';
import type { GameFileService } from '../game-files/game-file.service.js';
import type { UserService } from '../users/user.service.js';
import type { UserProfile } from '../users/user.types.js';
import { extractGameProfile } from '../xml/profile-extractor.js';
import type { XmlEngine } from '../xml/xml-engine.service.js';

export interface AuthenticatedSession {
  token: string;
  user: UserProfile;
  gameFileId: string;
}

/**
 * GameInfo.xml acts as the login credential: no username/password is stored or requested.
 *
 * Security boundary: JWT is a session token, NOT proof that a later uploaded file
 * belongs to the same player. Ownership is established by matching cityId+gameId
 * extracted from the 0x79/GZip/LZ4 decoded XML and by the game's GHash integrity value.
 */
export class AuthService {
  constructor(
    private readonly xmlEngine: XmlEngine,
    private readonly users: UserService,
    private readonly gameFiles: GameFileService,
    private readonly signToken: (payload: AuthTokenPayload) => string,
    private readonly maxUploadBytes: number,
  ) {}

  async authenticateFromXml(source: Readable, originalName: string): Promise<AuthenticatedSession> {
    this.assertXmlFilename(originalName);

    const tempDir = await mkdtemp(join(tmpdir(), 'township-upload-'));
    const tempPath = join(tempDir, 'GameInfo.xml');
    try {
      await streamToFile(source, tempPath, this.maxUploadBytes);

      const encodedFile = await readFile(tempPath);
      let decodedXml: Buffer;
      try {
        decodedXml = this.xmlEngine.decode(encodedFile);
      } catch {
        throw badRequest('Dosya 0x79/LZ4 GameInfo.xml formatinda decode edilemedi', 'INVALID_XML_FILE');
      }

      const identity = extractGameProfile(decodedXml);
      const user = await this.users.upsertProfile(identity);

      // Every successful upload becomes an immutable GridFS history entry.
      const file = await this.gameFiles.store(
        {
          userId: user.id,
          cityId: identity.cityId,
          gameId: identity.gameId,
          source: 'upload',
        },
        createReadStream(tempPath),
      );

      const token = this.signToken({ sub: user.id, cityId: user.cityId, gameId: user.gameId, clanId: user.clanId });
      return { token, user, gameFileId: file.fileId };
    } finally {
      await rm(tempDir, { recursive: true, force: true });
    }
  }

  async getSessionUser(payload: AuthTokenPayload): Promise<UserProfile> {
    const user = await this.users.getById(payload.sub);
    if (user.cityId !== payload.cityId || user.gameId !== payload.gameId) {
      throw unauthorized('Token kullanicisi ile profil eslesmiyor');
    }
    return user;
  }

  private assertXmlFilename(name: string): void {
    const base = name.split(/[\\/]/).pop() ?? '';
    if (!/\.xml$/i.test(base) || base.length > 255) {
      throw badRequest('Yalnizca .xml uzantili GameInfo.xml yuklenebilir', 'INVALID_FILE_TYPE');
    }
  }
}
