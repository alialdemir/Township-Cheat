# Township-Cheat — AI Development Infrastructure (`.agents`)

Single source of truth for agent definitions, skills, engineering rules, and architecture/domain
reference material in this repository.

**Authoritative order:** actual code → `backend/README.md` / `backend/SECURITY.md` / `docs/stitch-html-to-components.md` / `design/township_pazar_tasar_m_sistemi.md` → `.agents/rules/` → `.agents/skills/` → agent personas.
If a rule contradicts the code, **the code wins**: report the discrepancy, follow the closest existing pattern, and do not introduce a new convention silently.

## Repository map (real paths)

```text
backend/                  Node.js 22 + TypeScript ESM (NodeNext), Express 5, MongoDB native driver
  src/server.ts           Env, container, Mongo connect, listen, graceful shutdown
  src/app.ts              createApp(container) — route mounts under /api/*
  src/container.ts        Container interface + createContainer(env) composition root
  src/config/env.ts       loadEnv() fail-fast required env vars
  src/infrastructure/     mongo.ts, auth/jwt.ts, auth/auth.middleware.ts, langueedu/*
  src/shared/             errors.ts (AppError, errorHandler), http.ts (asyncHandler), stream.ts
  src/modules/            auth, catalog, game-files, payments, campaigns, transactions,
                          users, resources (IResourceUpdater), xml (ts-codec, xml-engine, processor)
  docs/                   GameInfo.md, GlobalVars.md, LocalInfo.md  (partly stale — see below)
  README.md, SECURITY.md  Authoritative backend spec and safety constraints

clients/                  Yarn 4.5.0 workspaces + Turborepo (NOT the root package.json)
  apps/next/              Next.js 16 App Router (next-app), Tailwind v4, output: standalone
  apps/expo/              Expo SDK 54 + Expo Router (expo-app)
  apps/desktop/           Electron 45 thin web shell (plain JS: src/main.js, src/preload.js)
  packages/app/           Feature composition pages: features/<feature>/<feature>-page.tsx (alias: app/*)
  packages/ui/            @my/ui — Tamagui 3.3.3 + @tamagui/tailwind + Core/Common namespaces
  packages/config/        @my/config — createTamagui, kebab-case semantic roles, fonts, animations
  packages/core/          @my/core — Result/ResultOf, provider contracts, ServiceBase, contexts
  packages/common/        @my/common — axios HttpClient, ServiceContainer, LeCommonProviders
  packages/query/         @my/query — QueryProviders (staleTime 60s); no domain hooks yet
  biome.json              Biome 1.9.3 enforcement (no console.log, import type)

python/                   Operational scripts (no requirements.txt)
  stitch2tamagui.py       v15: Stitch Tailwind HTML → @my/ui + packages/app + Next page
  wiki_browser.py         Fandom API → Markdown → ChatGPT SEO rewriting via Playwright
  markdown_v2/, parcalar/ Generated wiki corpus and input chunks

design/                   Design system spec, architecture notes, Stitch HTML + stitch-map.json
docs/                     stitch-html-to-components.md (operational prompt), gameinfo.md, fikirler.md
```

**Important:** the root `package.json` / `yarn.lock` (Yarn v1, one dependency) are disconnected from
the real projects. Run commands from `backend/` (npm) or `clients/` (Yarn 4), never from root.

## Agents (`agents/`)

| Agent | When to use | Main areas |
| --- | --- | --- |
| `frontend-architect.md` | Next/Expo/Tamagui/Tailwind UI, routes, design tokens, i18n | `clients/apps/*`, `clients/packages/*` |
| `backend-engineer.md` | Express modules, MongoDB collections, catalog/payment/auth, tests | `backend/src/` |
| `stitch-converter.md` | Converting Stitch HTML into `@my/ui` components + feature pages | `design/`, `clients/packages/{ui,app}`, `clients/apps/next/app` |
| `python-automation.md` | `stitch2tamagui.py` / `wiki_browser.py` changes or runs | `python/` |

## Skills (`skills/`)

See `skills/INDEX.md` for triggers and agent→skill mapping.

## Rules (`rules/`)

- `tailwind-v4-tamagui-v3.md` — semantic Tailwind v4 classes, static lookup maps, no `$` inline tokens
- `dual-platform-routes.md` — Next + Expo parity, thin pages, dependency direction, header/footer freeze
- `backend-safety.md` — XML codec invariants, additive resource updates, payment/catalog safety, ESM `.js`
- `typescript-and-biome.md` — Biome 1.9.3, tsconfig quirks, explicit typecheck
- `i18n-and-copy.md` — actual i18n state and Turkish product copy

## Known stale / contradictory documents (do not follow blindly)

1. `design/ak_ve_kodlama_mant_mimari_not.md` and `design/packages_config_packages_core_i18n_tipler.md`
   are **drafts**, not implemented specs: ~28 `/api/v1/*` endpoints, `DESIGN.md`, root `tailwind.config.js`,
   `packages/core/src/i18n/tr.json`, camelCase theme roles, `apps/electron`, `$onSurface` inline tokens,
   and `light-`/`dark-` class prefixes do **not** match the repo.
   `docs/stitch-html-to-components.md` §7 explicitly overrides them ("gerçek dosyalar geçerlidir").
2. `backend/docs/GameInfo.md`, `GlobalVars.md`, `LocalInfo.md` still mention deleted Python scripts
   (`ts_codec.py`, `set_currency.py`, ...) and a personal worktree path. The logic now lives in
   `backend/src/modules/xml/ts-codec.ts` and `backend/src/modules/resources/`.
3. `backend/SECURITY.md` and `backend/README.md` omit `campaignCode`, now allowed by the strict
   allowlist in `backend/src/modules/payments/payment.routes.ts`.
4. `clients/apps/next/__tests__/build.test.ts` asserts starter routes (`ƒ /user/[id]`) and
   `clients/apps/expo/app/index.tsx` still renders the starter `HomeScreen`; Expo has none of the
   Next routes yet. `clients/package.json` `vercel:install` pins Yarn 3.5 while `.yarnrc.yml` is 4.5.0.
5. `clients/apps/next/app/layout.tsx` loads Google Fonts Karla + Source Serif 4 (not DM Sans/JetBrains
   Mono from the design spec); `clients/apps/expo/app/_layout.tsx` still loads Inter.
6. `clients/packages/ui/src/components/landing/hero.tsx:31` has invalid inline
   `style={{ color: "on-primary" }}`; `clients/apps/next/next.config.js` has
   `typescript.ignoreBuildErrors: true` — always run explicit typechecks.
7. `docs/stitch-html-to-components.md` calls the frozen header `landing/header.tsx` /
   `Landing.Header`; the real file is `clients/packages/ui/src/components/landing/landing-header.tsx`
   exporting `LandingHeader`.

## Commands (from actual scripts)

```bash
# Backend (npm, ESM/NodeNext — imports end in .js)
cd backend
npm install
npm run dev          # tsx watch src/server.ts
npm run typecheck    # tsc -p tsconfig.json --noEmit
npm test             # tsx --test "src/**/*.test.ts"
npm run build        # tsc -p tsconfig.json && npm start -> node dist/server.js

# Clients (Yarn 4.5.0 + Turborepo)
cd clients
yarn install
yarn build           # @my/config + @my/ui (tamagui-build --skip-types)
yarn web             # yarn build && cd apps/next && yarn dev
yarn web:prod        # yarn workspace next-app build
yarn native          # cd apps/expo && yarn start
yarn check-tamagui   # tamagui check
yarn test            # vitest run
yarn desktop         # yarn workspace desktop dev

# Targeted checks
cd clients && yarn biome check packages/app/features/<feature> packages/ui/src/components
cd clients && yarn tsc --noEmit -p apps/next/tsconfig.json

# Python tooling
python3 python/stitch2tamagui.py design/code.html --repo . --no-ai
cd python && python3 wiki_browser.py
```

## Scope & safety

- This is a **game file / marketplace tooling** project: never write secrets into `.env` or
  `clients/apps/desktop/.env`, never log JWTs, AWS tokens, or `GHash`, and never bypass the
  backend's ownership and payment verification checks (`backend/SECURITY.md`).
- Keep changes inside the relevant subproject (`backend/`, `clients/`, `python/`, `design/`, `docs/`).
- Do not rewrite `LandingHeader` (`clients/packages/ui/src/components/landing/landing-header.tsx`)
  or `Landing.Footer` (`clients/packages/ui/src/components/landing/footer.tsx`) when generating
  Stitch components; `docs/stitch-html-to-components.md`'s `header.tsx` / `Landing.Header` naming is stale.
