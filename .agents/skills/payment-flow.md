# Catalog, Payment & Campaign Flow

Authoritative: `backend/README.md`, `backend/SECURITY.md`, `backend/src/app.ts`,
`backend/src/modules/catalog/`, `backend/src/modules/payments/`, `backend/src/modules/campaigns/`,
`backend/src/modules/transactions/`.

## Catalog (single source of truth)

- `GET /api/catalog` (public) → `catalog.json` from `CATALOG_URL`, 60 s cache + schema validation in
  `backend/src/modules/catalog/catalog.service.ts`.
- All prices, amounts, and bonuses are computed **server-side** from the catalog. Never trust
  client-supplied amounts. `backend/src/modules/payments/plan-code.map.ts` is fail-closed: only
  explicit `packageId → planCode` mappings are accepted.

## Strict input allowlist

`backend/src/modules/payments/payment.routes.ts` `parseInitiateBody` allows only:
`packageId`, `gameFileId`, `paymentToken`, `campaignCode`. Any other field → `400 FORBIDDEN_FIELD`.
Validate ID regexes and max lengths on token/campaign code. Note that `backend/SECURITY.md` and
`backend/README.md` predate `campaignCode` — the code wins.

## State chain

`PENDING → PAYMENT_PROCESSING → PAYMENT_SUCCEEDED | FAILED`, then
`XML_PROCESSING → COMPLETED`; mirrored in `payments` and `transactions`
(`backend/src/modules/transactions/`). Idempotency key has a unique index in
`backend/src/infrastructure/database/mongo.ts`. Provider verification is server-side only; raw card
data never enters this backend.

## Post-payment

`POST /api/payments` success triggers `backend/src/modules/xml/xml-update.processor.ts`
(see `.agents/skills/xml-resource-update.md`). `campaigns` / `campaign_usages` are admin-only under
`/api/admin/campaigns` (`x-admin-key`, `ADMIN_API_KEY`); never add client-writable campaign routes.

## Verification

```bash
cd backend
npm run typecheck
npm test
```
