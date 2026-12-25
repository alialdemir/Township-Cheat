import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AppError } from '../../shared/errors.js';
import { LangueEduApiClient } from './langueedu-api-client.js';
import { HttpLangueEduAuth, type LangueEduCredentials } from './langueedu-auth.js';

const credentials: LangueEduCredentials = {
  baseUrl: 'https://api.langueedu.com',
  username: 'ENV_USER',
  password: 'TOP_SECRET_PASSWORD',
  clientId: 'langueedu-web',
};

const ok = (body: unknown, status = 200): Response =>
  ({ ok: status >= 200 && status < 300, status, json: async () => body }) as Response;

describe('HttpLangueEduAuth', () => {
  it('logs in with ENV credentials, required headers and caches the token', async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const fetchImpl: typeof fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      return ok({ token: 'SECRET_TOKEN', expiresIn: 3600 });
    };
    const auth = new HttpLangueEduAuth(credentials, fetchImpl);

    const [a, b] = await Promise.all([auth.getToken(), auth.getToken()]);
    assert.equal(a, 'SECRET_TOKEN');
    assert.equal(b, 'SECRET_TOKEN');
    assert.equal(calls.length, 1, 'concurrent getToken must not trigger duplicate login');
    assert.equal(calls[0].url, 'https://api.langueedu.com/api/Auth/login');
    assert.equal(calls[0].init?.method, 'POST');
    const headers = calls[0].init?.headers as Record<string, string>;
    assert.equal(headers['x-learned-language'], 'en');
    assert.equal(headers['accept-language'], 'en');
    assert.equal(headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(String(calls[0].init?.body)), {
      username: 'ENV_USER',
      password: 'TOP_SECRET_PASSWORD',
      clientId: 'langueedu-web',
    });
  });

  it('refreshes only after expiry margin, not on every call', async () => {
    let now = 1_000_000;
    let logins = 0;
    const auth = new HttpLangueEduAuth(
      credentials,
      async () => {
        logins += 1;
        return ok({ accessToken: `TOKEN_${logins}`, expiresIn: 3600 });
      },
      () => now,
    );

    assert.equal(await auth.getToken(), 'TOKEN_1');
    now += 3500_000; // 3500s < 3600s - 60s margin
    assert.equal(await auth.getToken(), 'TOKEN_1');
    assert.equal(logins, 1);

    now += 100_000; // crosses expiry margin
    assert.equal(await auth.getToken(), 'TOKEN_2');
    assert.equal(logins, 2);
  });

  it('uses JWT exp claim to schedule proactive refresh', async () => {
    const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 120 })).toString('base64url');
    const jwtToken = `header.${payload}.signature`;
    let now = Date.now();
    let logins = 0;
    const auth = new HttpLangueEduAuth(
      credentials,
      async () => {
        logins += 1;
        return ok({ token: jwtToken });
      },
      () => now,
    );

    assert.equal(await auth.getToken(), jwtToken);
    assert.equal(logins, 1);
    now += 30_000; // still outside 60s margin
    assert.equal(await auth.getToken(), jwtToken);
    assert.equal(logins, 1);
    now += 31_000; // within 60s margin of exp
    assert.equal(await auth.getToken(), jwtToken);
    assert.equal(logins, 2);
  });
});

describe('LangueEduApiClient', () => {
  it('attaches backend token and refreshes once on 401', async () => {
    let now = 1_000_000;
    let logins = 0;
    let paymentCalls = 0;
    const auth = new HttpLangueEduAuth(
      credentials,
      async () => {
        logins += 1;
        return ok({ token: `TOKEN_${logins}`, expiresIn: 3600 });
      },
      () => now,
    );

    const fetchImpl: typeof fetch = async (url, init) => {
      if (String(url).endsWith('/api/Payments')) {
        paymentCalls += 1;
        const headers = init?.headers as Record<string, string>;
        if (headers.Authorization === 'TOKEN_1') return ok('expired', 401);
        return ok({ success: true });
      }
      throw new Error('unexpected url');
    };

    const client = new LangueEduApiClient(credentials.baseUrl, auth, fetchImpl);
    const result = await client.post<{ success: boolean }>('/api/Payments', {
      body: { planCode: 'gold-1', idempotencyKey: 'k1' },
      headers: { 'x-learned-language': 'en', 'accept-language': 'en' },
    });

    assert.deepEqual(result, { success: true });
    assert.equal(logins, 2);
    assert.equal(paymentCalls, 2);
  });

  it('does not expose secret values in API error messages', async () => {
    const auth = new HttpLangueEduAuth(credentials, async () =>
      ok('TOP_SECRET_PASSWORD in response body', 500),
    );
    await assert.rejects(
      () => auth.getToken(),
      (err: unknown) =>
        err instanceof AppError &&
        err.statusCode === 502 &&
        !err.message.includes('TOP_SECRET_PASSWORD'),
    );
  });
});
