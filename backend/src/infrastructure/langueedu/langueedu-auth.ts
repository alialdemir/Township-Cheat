import { AppError } from '../../shared/errors.js';

export interface LangueEduCredentials {
  baseUrl: string;
  username: string;
  password: string;
  clientId: string;
}

export interface LangueEduTokenProvider {
  /** Returns a cached valid token, refreshing only when needed (single-flight). */
  getToken(): Promise<string>;
  /** Drops the cached token after a 401 so the next call re-authenticates. */
  invalidate(): void;
}

const DEFAULT_TTL_MS = 15 * 60_000;
const REFRESH_MARGIN_MS = 60_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** Reads a JWT `exp` claim purely to schedule refresh; never verifies or logs it. */
function readJwtExpiryMs(token: string): number | null {
  const parts = token.split('.');
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8')) as unknown;
    if (isRecord(payload) && typeof payload.exp === 'number' && payload.exp > 0) {
      return payload.exp * 1000;
    }
  } catch {
    // Opaque token: fall back to default TTL.
  }
  return null;
}

function parseTokenResponse(body: unknown, nowMs: number): { token: string; expiresAtMs: number } {
  const root = isRecord(body) ? body : {};
  const data = isRecord(root.data) ? root.data : {};
  const sources = [root, data];

  let token: string | null = null;
  if (typeof body === 'string' && body.trim()) {
    token = body.trim();
  } else {
    for (const src of sources) {
      const candidate = src.token ?? src.accessToken ?? src.access_token;
      if (typeof candidate === 'string' && candidate.trim()) {
        token = candidate.trim();
        break;
      }
    }
  }
  if (!token) {
    throw new AppError(502, 'LANGUEEDU_AUTH_FAILED', 'LangueEdu token alinamadi');
  }

  let ttlMs = DEFAULT_TTL_MS;
  for (const src of sources) {
    const raw = src.expiresIn ?? src.expires_in ?? src.ttl;
    if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) {
      ttlMs = raw > 10_000 ? raw : raw * 1000; // seconds or milliseconds
      break;
    }
    if (typeof raw === 'string' && /^\d+$/.test(raw)) {
      const n = Number(raw);
      ttlMs = n > 10_000 ? n : n * 1000;
      break;
    }
  }

  let expiresAtMs = nowMs + ttlMs;
  for (const src of sources) {
    const raw = src.expiresAt ?? src.expiration;
    if (typeof raw === 'string' && !Number.isNaN(Date.parse(raw))) {
      expiresAtMs = Date.parse(raw);
      break;
    }
    if (typeof raw === 'number' && raw > 0) {
      expiresAtMs = raw > 10_000 ? raw : raw * 1000;
      break;
    }
  }
  const jwtExp = readJwtExpiryMs(token);
  if (jwtExp !== null) expiresAtMs = Math.min(expiresAtMs, jwtExp);

  return { token, expiresAtMs };
}

/**
 * Centralized LangueEdu authentication. Credentials come exclusively from ENV;
 * neither credentials nor tokens are ever logged or returned to the frontend.
 */
export class HttpLangueEduAuth implements LangueEduTokenProvider {
  private token: string | null = null;
  private expiresAtMs = 0;
  private inflight: Promise<string> | null = null;

  constructor(
    private readonly credentials: LangueEduCredentials,
    private readonly fetchImpl: typeof fetch = fetch,
    private readonly now: () => number = Date.now,
    private readonly refreshMarginMs: number = REFRESH_MARGIN_MS,
  ) {}

  invalidate(): void {
    this.token = null;
    this.expiresAtMs = 0;
    this.inflight = null;
  }

  async getToken(): Promise<string> {
    const nowMs = this.now();
    if (this.token && nowMs < this.expiresAtMs - this.refreshMarginMs) {
      return this.token;
    }
    if (this.inflight) return this.inflight;

    this.inflight = this.login(nowMs)
      .then(({ token, expiresAtMs }) => {
        this.token = token;
        this.expiresAtMs = expiresAtMs;
        return token;
      })
      .finally(() => {
        this.inflight = null;
      });
    return this.inflight;
  }

  private async login(nowMs: number): Promise<{ token: string; expiresAtMs: number }> {
    let response: Response;
    try {
      response = await this.fetchImpl(`${this.credentials.baseUrl}/api/Auth/login`, {
        method: 'POST',
        headers: {
          'x-learned-language': 'en',
          'accept-language': 'en',
          'Content-Type': 'application/json',
        },
        // Secrets never appear in logs or error messages.
        body: JSON.stringify({
          username: this.credentials.username,
          password: this.credentials.password,
          clientId: this.credentials.clientId,
        }),
        cache: 'no-store',
      });
    } catch {
      throw new AppError(502, 'LANGUEEDU_UNAVAILABLE', 'LangueEdu servisine ulasilamadi');
    }

    if (!response.ok) {
      // Never include response body: it may echo credentials/tokens.
      throw new AppError(502, 'LANGUEEDU_AUTH_FAILED', `LangueEdu kimlik dogrulama basarisiz (${response.status})`);
    }

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new AppError(502, 'LANGUEEDU_AUTH_FAILED', 'LangueEdu yaniti cozulemedi');
    }
    return parseTokenResponse(body, nowMs);
  }
}
