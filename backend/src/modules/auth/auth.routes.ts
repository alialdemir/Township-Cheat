import Busboy from 'busboy';
import { Router, type RequestHandler } from 'express';
import { badRequest } from '../../shared/errors.js';
import { asyncHandler } from '../../shared/http.js';
import type { AuthService } from './auth.service.js';

export function createAuthRoutes(auth: AuthService, requireAuth: RequestHandler): Router {
  const router = Router();

  // POST /api/auth/game-file  (multipart/form-data, field: "file")
  router.post(
    '/game-file',
    asyncHandler(async (req, res) => {
      const contentType = req.header('content-type') ?? '';
      if (!contentType.toLowerCase().startsWith('multipart/form-data')) {
        throw badRequest('multipart/form-data bekleniyor', 'INVALID_CONTENT_TYPE');
      }

      const session = await new Promise<Awaited<ReturnType<AuthService['authenticateFromXml']>>>(
        (resolve, reject) => {
          let handled = false;
          let parser: ReturnType<typeof Busboy>;
          try {
            parser = Busboy({ headers: req.headers, limits: { files: 1, fields: 5 } });
          } catch {
            reject(badRequest('Gecersiz multipart istegi'));
            return;
          }
          parser.on('file', (field, stream, info) => {
            if (handled || (field !== 'file' && field !== 'gameFile')) {
              stream.resume();
              return;
            }
            handled = true;
            auth.authenticateFromXml(stream, info.filename ?? '').then(resolve, reject);
          });
          parser.on('error', reject);
          parser.on('close', () => {
            if (!handled) reject(badRequest('GameInfo.xml dosyasi gerekli (alan: file)'));
          });
          req.pipe(parser);
        },
      );

      res.json(session);
    }),
  );

  // GET /api/auth/me
  router.get(
    '/me',
    requireAuth,
    asyncHandler(async (req, res) => {
      const user = await auth.getSessionUser(req.auth!);
      res.json({ user });
    }),
  );

  return router;
}
