# Domain: Catalog, Orders & Campaigns

## Catalog (`backend/src/modules/catalog/`)

- `catalog.json` from `CATALOG_URL` (see `backend/.env.example` and
  `clients/apps/next/public/data/catalog.json`) is the **single source of truth** for package
  prices, amounts, and bonuses; cached 60 s and schema-validated in `catalog.service.ts`.
- `backend/src/modules/payments/plan-code.map.ts` maps `packageId → planCode` explicitly and fails
  closed on unknown packages.

## Payment state chain

`PENDING → PAYMENT_PROCESSING → PAYMENT_SUCCEEDED | FAILED`, then
`XML_PROCESSING → COMPLETED`. States are tracked in `payments` and `transactions`
(`backend/src/modules/payments/payment.types.ts`, `backend/src/modules/transactions/`);
the idempotency key has a unique index in `backend/src/infrastructure/database/mongo.ts`.

`POST /api/payments` accepts **only** `packageId`, `gameFileId`, `paymentToken`, `campaignCode`
(strict allowlist in `payment.routes.ts`; any extra field → `400 FORBIDDEN_FIELD`). Provider
verification is server-side; raw card data never enters this backend. `backend/SECURITY.md` and
`backend/README.md` predate `campaignCode` — code wins.

## Campaigns (`backend/src/modules/campaigns/`)

- Collections `campaigns` and `campaign_usages`, exposed only under `/api/admin/campaigns`
  with `x-admin-key` (`ADMIN_API_KEY`). Admin operations: create, list, get, patch, deactivate, usages.
- No client-writable campaign endpoints; campaign discounts/bonuses are validated server-side.

## Downstream effect

A successful payment triggers `backend/src/modules/xml/xml-update.processor.ts` (see
`.agents/domain/xml_game_file.md`) to produce a new GridFS `GameInfo.xml` revision with additive
gold / T-Cash updates at the original file length.
