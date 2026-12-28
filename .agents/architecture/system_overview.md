# System Overview (actual state)

Township-Cheat is a **Township game file / marketplace tooling** project: a Node/TypeScript backend
that decodes and safely updates `GameInfo.xml` after catalog-driven payments, a Next.js + Expo +
Tailwind/Tamagui storefront, an Electron web shell, and Python utilities for converting Stitch HTML
into components and rewriting Township wiki content.

## Components

| Component | Path | Role |
| --- | --- | --- |
| Backend API | `backend/src/server.ts`, `backend/src/app.ts`, `backend/src/container.ts` | Express 5 + MongoDB native driver + GridFS, JWT auth, catalog, XML updates, payments, campaigns |
| Storefront (web) | `clients/apps/next/` | Next.js 16 App Router, Tailwind v4 + Tamagui 3.3.3, `output: 'standalone'`, `/` → `/landing` |
| Mobile | `clients/apps/expo/` | Expo SDK 54 + Expo Router (starter-only routes today) |
| Desktop shell | `clients/apps/desktop/` | Electron 45 plain-JS shell opening `apps/next` (`APP_URL` / `WEB_URL` / `NEXT_PUBLIC_APP_URL`) |
| Shared packages | `clients/packages/{app,ui,config,core,common,query}/` | Feature pages, UI kit, tokens, contracts/HTTP, TanStack Query provider |
| Stitch generator | `python/stitch2tamagui.py` | Stitch HTML → `@my/ui` + feature page + Next page |
| Wiki pipeline | `python/wiki_browser.py` | Fandom API → Markdown → ChatGPT SEO rewriting → `python/markdown_v2/` |

## Data stores

- MongoDB (`backend/src/infrastructure/database/mongo.ts`): `users`, `game_files`, `payments`,
  `transactions`, `campaigns`, `campaign_usages`, GridFS bucket `game_files_binary`; 15 indexes.
- Browser `localStorage`: cart (`township-cart-v1`, `clients/packages/ui/src/components/cart/cart-store.tsx`)
  and UI language (`ui-language`, `clients/packages/ui/src/i18n/core.ts`). Cart/checkout are mock-only.
- `clients/apps/next/public/data/catalog.json` — catalog source served for `CATALOG_URL`.

## Current vs intended state (important)

- **Implemented:** backend XML codec, GridFS history, auth, catalog, payments, campaigns, admin routes,
  and ~35 Next feature pages generated from Stitch HTML (`design/stitch-map.json`).
- **Not yet implemented / stale drafts:** no frontend calls to the backend API (no domain services or
  query hooks), no `/api/v1/*` BFF, no Expo parity for Next routes, no server cart / iyzico checkout,
  no Electron `Process Guard` or sync engine, no `DESIGN.md` / root `tailwind.config.js`, no
  `ComingSoonScreen`, no rate limiting in backend.
- See `.agents/AGENTS.md` "Known stale / contradictory documents" for the full list.

## Agent → Skill map

| Agent | Skills | Main areas |
| --- | --- | --- |
| `frontend-architect` | `stitch-html-to-components`, `frontend-feature-pipeline`, `design-token-usage`, `frontend-api-chain` | `clients/` |
| `backend-engineer` | `backend-module`, `xml-resource-update`, `payment-flow` | `backend/src/` |
| `stitch-converter` | `stitch-html-to-components`, `frontend-feature-pipeline` | `design/`, `clients/` |
| `python-automation` | `python-stitch-converter`, `python-wiki-scraper` | `python/` |
