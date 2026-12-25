import type { RequestHandler } from 'express';
import { unauthorized } from '../../shared/errors.js';
import type { JwtService } from './jwt.js';

declare global {
  namespace Express {
    interface Request {
      auth?: { sub: string; cityId: string; gameId: string; clanId?: string | null };
    }
  }
}

export function requireAuth(jwtService: JwtService): RequestHandler {
  return (req, _res, next) => {
    const header = req.header('authorization');
    if (!header?.startsWith('Bearer ')) {
      next(unauthorized());
      return;
    }
    try {
      req.auth = jwtService.verify(header.slice('Bearer '.length).trim());
      next();
    } catch (err) {
      next(err);
    }
  };
}
