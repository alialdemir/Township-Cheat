# Backend Module Architecture

Node.js ESM (`NodeNext`, `.js` import extensions), Express 5.3, MongoDB native driver 7.10 + GridFS,
JWT (`jsonwebtoken`), `busboy`, `cors`, `dotenv`, `lz4js`. No ORM, no schema-validation library.

## Composition

- `backend/src/config/env.ts` — `Env` + `loadEnv(source = process.env)` (fail-fast required vars).
- `backend/src/container.ts` — `Container` interface + `createContainer(env)`.
- `backend/src/server.ts` — env, container, `mongo.connect()`, `app.listen(env.port)`, SIGINT/SIGTERM.
- `backend/src/app.ts` — `createApp(container)`, mounts `/api/*` routers.
- `backend/src/shared/` — `errors.ts` (`AppError`, `badRequest`/`unauthorized`/`forbidden`/`notFound`/
  `conflict`, `errorHandler` → `{ error: { code, message } }`), `http.ts` (`asyncHandler`), `stream.ts`.
- `backend/src/infrastructure/` — `database/mongo.ts` (`COLLECTIONS`, 15 indexes),
  `auth/jwt.ts`, `auth/auth.middleware.ts` (`requireAuth`),
  `langueedu/langueedu-auth.ts` + `langueedu-api-client.ts` (ENV-only, in-memory token, 60 s
  refresh margin, single-flight).

## Mounted routes (`backend/src/app.ts`)

| Mount | Module | Auth |
| --- | --- | --- |
| `GET /api/health` | inline | public |
| `GET /api/catalog` | `modules/catalog/` | public, 60 s cache |
| `POST /api/auth/game-file`, `GET /api/auth/me` | `modules/auth/` | upload creates JWT; `/me` JWT |
| `GET /api/game-files`, `/:fileId`, `/:fileId/download` | `modules/game-files/` | JWT + `userId` ownership |
| `POST /api/payments`, `GET /api/payments`, `/:paymentId` | `modules/payments/` | JWT |
| `POST/GET /api/admin/campaigns`, `GET/PATCH /:campaignId`, `POST /:campaignId/deactivate`, `GET /:campaignId/usages` | `modules/campaigns/` | `x-admin-key` |

No `/api/v1/*` routes exist. Auth is applied per-router (`container.auth`), not globally.

## Modules (`backend/src/modules/`)

`auth`, `catalog`, `game-files`, `payments`, `campaigns`, `transactions`, `users`,
`resources` (`IResourceUpdater`, registry, gold/tcash/xml updaters),
`xml` (`ts-codec`, `xml-engine.service`, `resource-updater`, `xml-update.processor`, `profile-extractor`).

Each module follows `*types.ts`, `*repository.ts`, `*service.ts`, `*routes.ts`, `*.test.ts`
(colocated `node:test` + `fetch` against ephemeral server with stubbed `Container`).

## Cross-cutting

- Validation: hand-written parsers (`parseInitiateBody`, `parseCreateBody`, `validateCatalog`),
  strict allowlists, ID regexes, max lengths.
- Secrets: `backend/.env.example` documents required vars including `ADMIN_API_KEY`; never commit
  `.env` or log tokens / `GHash` / AWS tokens.
