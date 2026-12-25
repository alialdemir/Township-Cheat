import { Router, type RequestHandler } from 'express';
import { notFound } from '../../shared/errors.js';
import { asyncHandler } from '../../shared/http.js';
import type { GameFileService } from './game-file.service.js';
import { toPublicGameFile } from './game-file.types.js';

export function createGameFileRoutes(
  gameFiles: GameFileService,
  requireAuth: RequestHandler,
): Router {
  const router = Router();
  router.use(requireAuth);

  // GET /api/game-files — current user's immutable XML history (newest first)
  router.get(
    '/',
    asyncHandler(async (req, res) => {
      const files = await gameFiles.listByUser(req.auth!.sub);
      res.json({ files: files.map(toPublicGameFile) });
    }),
  );

  // GET /api/game-files/:fileId — single metadata record, only if owned
  router.get(
    '/:fileId',
    asyncHandler(async (req, res) => {
      const file = await gameFiles.getOwned(String(req.params.fileId), req.auth!.sub);
      res.json({ file: toPublicGameFile(file) });
    }),
  );

  // GET /api/game-files/:fileId/download — streaming GridFS download (madde 9)
  router.get(
    '/:fileId/download',
    asyncHandler(async (req, res, next) => {
      const fileId = String(req.params.fileId);
      const userId = req.auth!.sub;
      // Ownership check before opening any GridFS stream.
      const file = await gameFiles.getOwned(fileId, userId);
      const stream = await gameFiles.openOwnedDownload(fileId, userId);

      res.setHeader('Content-Type', 'application/xml');
      res.setHeader('Content-Disposition', 'attachment; filename="GameInfo.xml"');
      res.setHeader('Content-Length', String(file.size));
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('X-Content-Type-Options', 'nosniff');

      stream.on('error', (err: unknown) => {
        if (res.headersSent) {
          res.destroy();
          return;
        }
        const code = typeof err === 'object' && err !== null && 'code' in err ? err.code : null;
        if (code === 26 || code === 'NO_FILE') {
          next(notFound('Dosya icerigi bulunamadi'));
          return;
        }
        next(err);
      });
      res.on('close', () => {
        if (!res.writableEnded) stream.destroy();
      });
      stream.pipe(res);
    }),
  );

  return router;
}
