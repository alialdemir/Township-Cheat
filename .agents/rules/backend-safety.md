# Backend Safety & Implementation Rules

Authoritative sources: `backend/README.md`, `backend/SECURITY.md`, `backend/src/app.ts`,
`backend/src/config/env.ts`, `backend/src/shared/errors.ts`, `backend/src/modules/payments/payment.routes.ts`.

## Runtime & modules

- Node.js + TypeScript ESM (`"type": "module"`, `NodeNext`, `strict: true`): **every relative import
  ends in `.js`** (`import { loadEnv } from './config/env.js'`).
- Composition root: `backend/src/container.ts` (`Container` + `createContainer(env)`).
  `backend/src/server.ts` loads env, connects Mongo, starts listening, handles SIGINT/SIGTERM.
  `backend/src/app.ts` mounts named routers under `/api/*`. Validation is hand-written; no Zod/Yup.
- Module pattern (`backend/src/modules/<domain>/`): kebab-case files,
  `create<Domain>Routes(deps, requireAuth)`, `<Domain>Service`, `<Domain>Repository`,
  `<Domain>types.ts`, colocated `<name>.test.ts`.
- All async Express handlers are wrapped in `asyncHandler`; errors use `AppError` helpers
  (`badRequest`, `unauthorized`, `forbidden`, `notFound`, `conflict`) and `errorHandler` returns
  `{ error: { code, message } }` without stack traces.

## Configuration & auth

- `backend/src/config/env.ts` `loadEnv()` fails fast when required vars are missing:
  `MONGODB_URI`, `MONGODB_DATABASE`, `JWT_SECRET`, `CATALOG_URL`, `LANGUEEDU_USERNAME`,
  `LANGUEEDU_PASSWORD`. Defaults: `PORT=4000`, `JWT_EXPIRES_IN=7d`,
  `LANGUEEDU_API_BASE_URL=https://api.langueedu.com`, `LANGUEEDU_CLIENT_ID=langueedu-web`.
- Auth is XML-upload-based (`POST /api/auth/game-file`), yielding a JWT with
  `AuthTokenPayload { sub, cityId, gameId, clanId? }`; `requireAuth` is applied **per router**
  (`container.auth`), and every resource route checks `userId` ownership. Other users' files return
  `404` (never `403` or a leaked file id).
- Admin routes (`/api/admin/campaigns`) use `x-admin-key` (`ADMIN_API_KEY`).

## Game file & XML invariants (hard constraints)

- Codec chain (`backend/src/modules/xml/ts-codec.ts`): `0x79` MurmurHash2-derived XOR/delta wrapper
  → 8-byte header (LZ4 magic `04 22 4d 18` + uncompressed size) → LZ4 raw block (gzip fallback)
  → `<root>` XML. Re-encoding must preserve the **original total file size including zero padding**;
  32-bit signed int cap `2,147,483,647`.
- Only `money` (gold), `moneyCash` (T-Cash) and its `GHash` validation hash are modified. Amounts are
  **additive** on the current value. One `IResourceUpdater` strategy per category
  (`backend/src/modules/resources/`, `resource-updater-registry.ts`).
- GridFS stores immutable file history (`game_files_binary`, `game_files` metadata, `source` +
  `paymentId`); old files are never overwritten. Temp files are removed in `finally`
  (`backend/src/modules/xml/xml-update.processor.ts`).
- Download responses: `application/xml`, `attachment; filename="GameInfo.xml"`,
  `Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`.

## Catalog, payments & campaigns

- `GET /api/catalog` (public) fetches `catalog.json` from `CATALOG_URL`, caches 60 s and validates
  schema in `backend/src/modules/catalog/catalog.service.ts`. **Catalog is the single source of
  truth** for prices, amounts, and bonuses; never trust client-supplied prices.
- `POST /api/payments` strict field allowlist in `backend/src/modules/payments/payment.routes.ts`:
  `packageId`, `gameFileId`, `paymentToken`, `campaignCode`. Any other field → `400 FORBIDDEN_FIELD`;
  validate ID regexes and max lengths. `plan-code.map.ts` is fail-closed (explicit
  `packageId → planCode`). Idempotency key has a unique Mongo index.
- State chain: `PENDING → PAYMENT_PROCESSING → PAYMENT_SUCCEEDED | FAILED`, then
  `XML_PROCESSING → COMPLETED`, tracked in `payments` and `transactions`. Provider verification is
  server-side; raw card data never enters this backend.
- Campaigns (`/api/admin/campaigns`, `campaigns`, `campaign_usages`) are admin-only; do not add new
  client-writable campaign endpoints.

## Tests

- Use `node:test` + `node:assert/strict` + `fetch` against an ephemeral `app.listen(0)` with fake
  `Container` / stubbed repositories (see `backend/src/modules/auth/auth.routes.test.ts`); no live
  MongoDB required. Run `cd backend && npm run typecheck && npm test`.
