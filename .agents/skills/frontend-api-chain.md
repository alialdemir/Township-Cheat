# Frontend API Chain (services + TanStack Query)

Use when adding client-side calls to the real `backend/src/app.ts` endpoints.

## Actual state

- `clients/packages/common/src/utils/http-adapter.ts` — `HttpClient implements HttpClientProvider`
  (axios, BASE_URL_API from `clients/packages/core/src/constants/config-global.ts` via
  `window.__ENV__` injected by `clients/apps/next/utils/runtime-env.tsx`), 401 refresh single-flight,
  `X-Frontend-Version`, `X-Client-Id`, `Accept-Language`. `get/post/put/delete<T>` return `data`
  directly (not wrapped in `ResultOf<T>`).
- `clients/packages/core/src/type/result.ts` defines `ResultStatus`, `Result`, `ResultOf<T>`,
  `PaginatedList<T>`, but **no domain service files exist** beyond `service-base.ts` and **no domain
  query hooks exist** beyond `QueryProviders` (staleTime 60s) in `clients/packages/query/src/`.
- `clients/packages/core/src/services/service-base.ts` has 401 retry + `/Auth/refresh`;
  `isTokenExemptPath` in `http-adapter.ts` still lists `/Auth/login|register|refresh|forgot-password|reset-password`
  (LangueEdu-style auth that this backend does **not** expose — real auth is
  `POST /api/auth/game-file` XML upload).

## Rules

1. **Do not invent `/api/v1/*` endpoints.** Check `backend/src/app.ts` and `backend/README.md` first;
   if a needed endpoint does not exist, coordinate a backend change or ask the user.
2. Add typed models in `clients/packages/core/src/type/<domain>/` (kebab-case, named exports, barrel),
   matching the JSON actually returned by the backend. `ResultOf<T>` / `PaginatedList<T>` exist but
   are **not** currently used by the backend or `HttpClient` — do not assume they are the wire format.
3. Add a service class under `clients/packages/core/src/services/` using `HttpClientProvider`, wire it
   into `clients/packages/core/src/type/providers/container-service.ts` (`IContainerService`) and
   `clients/packages/common/src/utils/service-container.ts`.
4. Add domain hooks under `clients/packages/query/src/<domain>.ts` (SCREAMING_SNAKE key constants,
   array `queryKey` including params, `useLeServices()` or current container hook, explicit generic,
   `enabled: !!param` where relevant, invalidate affected keys on mutation success).
5. Consume hooks from `clients/packages/app/features/<feature>/<feature>-page.tsx` only; reusable
   `packages/ui` components receive data via props and never call services or query hooks.
6. `clients/biome.json`: no `console.log`, `import type`, 2 spaces, single quotes in TS.

## Verification

```bash
cd clients
yarn biome check packages/core/src packages/common/src packages/query/src packages/app/features
yarn tsc --noEmit -p apps/next/tsconfig.json
yarn build
```
