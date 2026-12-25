import { AppError } from '../../shared/errors.js';
import type { LangueEduTokenProvider } from './langueedu-auth.js';

export interface LangueEduPostOptions {
  body: Record<string, unknown>;
  /** Optional extra headers (e.g. idempotency key) added by payment flows. */
  headers?: Record<string, string>;
}

/**
 * Single entry point for all LangueEdu HTTP calls (madde 6).
 *
 * - Attaches the backend-managed Authorization token.
 * - Refreshes once on 401 and retries without duplicating side effects when
 *   callers supply an idempotencyKey (madde 7).
 * - Never logs headers, tokens, passwords or request/response bodies.
 */
export class LangueEduApiClient {
  constructor(
    private readonly baseUrl: string,
    private readonly auth: LangueEduTokenProvider,
    private readonly fetchImpl: typeof fetch = fetch,
  ) {}

  async post<T = unknown>(path: string, options: LangueEduPostOptions): Promise<T> {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${this.baseUrl}${normalizedPath}`;

    const call = async (token: string): Promise<Response> => {
      try {
        return await this.fetchImpl(url, {
          method: 'POST',
          headers: {
            'x-learned-language': 'en',
            'accept-language': 'en',
            'Content-Type': 'application/json',
            Authorization: token,
            ...options.headers,
          },
          body: JSON.stringify(options.body),
          cache: 'no-store',
        });
      } catch {
        throw new AppError(502, 'LANGUEEDU_UNAVAILABLE', 'LangueEdu servisine ulasilamadi');
      }
    };

    let response = await call(await this.auth.getToken());
    if (response.status === 401) {
      this.auth.invalidate();
      response = await call(await this.auth.getToken());
    }
    if (!response.ok) {
      throw new AppError(502, 'LANGUEEDU_API_ERROR', `LangueEdu istegi basarisiz (${response.status})`);
    }

    try {
      return (await response.json()) as T;
    } catch {
      throw new AppError(502, 'LANGUEEDU_API_ERROR', 'LangueEdu yaniti cozulemedi');
    }
  }
}
