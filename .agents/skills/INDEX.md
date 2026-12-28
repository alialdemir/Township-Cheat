# Township-Cheat Skill Catalog

Every skill is scoped to the actual stack: **Express 5 + MongoDB + XML codec** (`backend/`),
**Next.js 16 + Expo 54 + Tamagui 3.3.3 + Tailwind v4** (`clients/`), and the **Stitch/Python**
conversion & wiki tooling (`python/`).

## Frontend & design system

| Skill | Trigger | Agent(s) |
| --- | --- | --- |
| `stitch-html-to-components.md` | Stitch HTML → `@my/ui` components | `stitch-converter`, `frontend-architect` |
| `frontend-feature-pipeline.md` | New feature/route (Next + Expo parity) | `frontend-architect`, `stitch-converter` |
| `design-token-usage.md` | Colors, typography, spacing, radii, motion | `frontend-architect`, `stitch-converter` |
| `frontend-api-chain.md` | New frontend service / TanStack Query hook | `frontend-architect` |

## Backend

| Skill | Trigger | Agent(s) |
| --- | --- | --- |
| `backend-module.md` | New Express module, Mongo collection, route, `node:test` | `backend-engineer` |
| `xml-resource-update.md` | `GameInfo.xml` decode/re-encode, resource delta, GridFS | `backend-engineer` |
| `payment-flow.md` | Catalog, payment state chain, campaigns, idempotency | `backend-engineer` |

## Python tooling

| Skill | Trigger | Agent(s) |
| --- | --- | --- |
| `python-stitch-converter.md` | Changes/runs of `python/stitch2tamagui.py` | `python-automation`, `stitch-converter` |
| `python-wiki-scraper.md` | Changes/runs of `python/wiki_browser.py` | `python-automation` |

## Stale / intentionally excluded

- `design/ak_ve_kodlama_mant_mimari_not.md` and `design/packages_config_packages_core_i18n_tipler.md`
  are **design drafts**, not executable skills: `/api/v1/*`, `DESIGN.md`, root `tailwind.config.js`,
  `packages/core/src/i18n/tr.json`, camelCase roles, `$onSurface` inline tokens, `apps/electron`,
  `light-`/`dark-` class prefixes. Use `.agents/rules/` and real code instead.
- `backend/docs/GameInfo.md` / `GlobalVars.md` / `LocalInfo.md` reference deleted Python scripts;
  use `.agents/skills/xml-resource-update.md` and `backend/src/modules/xml/ts-codec.ts`.
