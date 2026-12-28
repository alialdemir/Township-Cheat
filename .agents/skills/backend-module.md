# Backend Vertical Module Generator (Express 5 + MongoDB)

Use for a new backend domain module in `backend/src/modules/<domain>/`.
See `.agents/rules/backend-safety.md` and `backend/README.md`.

## Layout

```text
backend/src/modules/<domain>/
  <domain>.types.ts          interfaces / types / status unions
  <domain>.repository.ts     MongoDB collection access (native driver)
  <domain>.service.ts        domain logic, calls repositories + infrastructure
  <domain>.routes.ts         create<Domain>Routes(deps, requireAuth) + asyncHandler
  <domain>.routes.test.ts    node:test + fetch against app.listen(0), stubbed Container
```

All relative imports **end in `.js`** (`NodeNext` ESM). Wire collection/index constants in
`backend/src/infrastructure/database/mongo.ts` (`COLLECTIONS`), add the module to `Container` and
`createContainer(env)` (`backend/src/container.ts`), and mount the router in `backend/src/app.ts`
under `/api/*` with explicit `requireAuth` (public routes justified).

## Rules

- Fail fast on required env in `backend/src/config/env.ts`; never hardcode secrets or URLs.
- Validate request bodies/params by hand (no Zod/Yup); use strict field allowlists where inputs are
  sensitive (see `backend/src/modules/payments/payment.routes.ts` → `400 FORBIDDEN_FIELD`).
- Wrap every async handler with `asyncHandler` (`backend/src/shared/http.ts`); throw `AppError`
  helpers (`badRequest`, `unauthorized`, `forbidden`, `notFound`, `conflict`) so `errorHandler`
  returns `{ error: { code, message } }` without stack traces.
- Auth via `requireAuth` (`backend/src/infrastructure/auth/auth.middleware.ts`); always check
  `req.auth.sub` ownership on user-owned documents; other users' resources → `404`.
- Use `asyncHandler` + `fetch` integration tests with a fake `Container` (see
  `backend/src/modules/auth/auth.routes.test.ts`), no live MongoDB needed. Cover happy path, invalid
  input, unauthorized, and cross-user ownership.

## Verification

```bash
cd backend
npm run typecheck
npm test
npm run build
```
