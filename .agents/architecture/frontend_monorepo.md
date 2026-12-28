# Frontend Monorepo Architecture

Yarn **4.5.0** workspaces (`clients/.yarnrc.yml`), Turborepo 1.13.4 (`clients/turbo.json`),
Node 22. `yarn build` builds only `@my/config` and `@my/ui` (`--exclude next-app --exclude desktop`).

## Packages

| Path | Name | Contents |
| --- | --- | --- |
| `clients/packages/app/` | `app` | `features/<feature>/<feature>-page.tsx` + `use-section-scroll.ts`, `provider/NextTamaguiProvider.tsx`, `index.ts` |
| `clients/packages/ui/` | `@my/ui` | Namespace exports from `src/index.tsx` (`Core`, `Common`, `Landing`, `Home`, `Checkout`, `Wiki`, `CartProvider/useCart`), `src/i18n/`, `src/components/core/*`, `src/components/common/*`, feature sections |
| `clients/packages/config/` | `@my/config` | `tamagui.config.ts` (`createTamagui` from `@tamagui/web`, `defaultConfig` from `@tamagui/config/v6`), `themes.ts` (kebab-case roles), `fonts.ts`, `animationsApp.ts` (`animationsCSS` from v5-css) |
| `clients/packages/core/` | `@my/core` | `type/result.ts`, `type/providers/*`, `services/service-base.ts`, `constants/config-global.ts`, contexts, hooks, utils |
| `clients/packages/common/` | `@my/common` | `utils/http-adapter.ts` (axios `HttpClient`), `utils/service-container.ts`, `providers/common.tsx` (`LeCommonProviders`) |
| `clients/packages/query/` | `@my/query` | `common/client.tsx` (`QueryProviders`, `getQueryClient()`, `staleTime: 60_000`), `src/index.tsx` |

## Apps & aliases

- `clients/apps/next/` — Next.js 16 App Router; `next.config.js`: `output: 'standalone'`,
  `/` → `/landing`, `typescript.ignoreBuildErrors: true`, `transpilePackages`, turbopack aliases
  (`react-native → react-native-web`, `react-native-svg → @tamagui/react-native-svg`,
  `react-native-safe-area-context → ./shims/react-native-safe-area-context.js`),
  `.web.tsx/.web.ts` first in `resolveExtensions`; `app/globals.css` imports Tailwind v4 theme +
  utilities (no preflight), `@fontsource` DM Sans / JetBrains Mono, `material-symbols/outlined.css`,
  and `@source` scanning of `packages/ui/src` and `packages/app`.
- `clients/apps/expo/` — Expo SDK 54 + Expo Router 6, `babel.config.js` aliases `app` and `@my/ui`,
  `@tamagui/babel-plugin` 2.7.7 (disabled on Android EAS builds and in dev), `metro.config.js`
  watches workspace root. Routes: `_layout.tsx`, `index.tsx` (starter), `user/[id].tsx`.
- `clients/apps/desktop/` — Electron 45 (`src/main.js`, `src/preload.js`), thin URL shell.

TS paths in `clients/tsconfig.json`: `app/* → ./packages/app/*`, `@my/ui/* → ./packages/ui/*`.

## Dependency direction (one-way)

```text
apps/*  →  packages/app  →  packages/ui  →  packages/config
                         →  packages/core, packages/common, packages/query
```

`packages/ui` must never import `packages/app`; reusable UI receives data via props, never calls
services or query hooks. Generated Stitch features live in `packages/app/features/**` +
`packages/ui/src/components/**`.
