import jwt, { type JwtPayload } from 'jsonwebtoken';
import { unauthorized } from '../../shared/errors.js';

/** Minimal JWT claims: never embed XML content or sensitive file data. */
export interface AuthTokenPayload {
  sub: string;
  cityId: string;
  gameId: string;
  clanId?: string | null;
}

export class JwtService {
  constructor(
    private readonly secret: string,
    private readonly expiresIn: string,
  ) {}

  sign(payload: AuthTokenPayload): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: this.expiresIn as jwt.SignOptions['expiresIn'],
    });
  }

  verify(token: string): AuthTokenPayload {
    try {
      const decoded = jwt.verify(token, this.secret) as JwtPayload;
      if (
        typeof decoded.sub !== 'string' ||
        typeof decoded.cityId !== 'string' ||
        typeof decoded.gameId !== 'string'
      ) {
        throw unauthorized('Gecersiz token icerigi');
      }
      return { sub: decoded.sub, cityId: decoded.cityId, gameId: decoded.gameId };
    } catch (err) {
      if (err instanceof jwt.JsonWebTokenError || err instanceof jwt.TokenExpiredError) {
        throw unauthorized('Gecersiz veya sureli dolmus token');
      }
      throw err;
    }
  }
}
