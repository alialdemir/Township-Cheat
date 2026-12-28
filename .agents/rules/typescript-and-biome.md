# TypeScript & Biome Rules

## Clients (`clients/`)

- Biome **1.9.3** (`clients/biome.json`) enforces:
  - `suspicious.noConsoleLog: "error"` — no `console.log`.
  - `style.useImportType: "error"` — use `import type { ... }`.
  - Formatter: 2 spaces, `lineWidth: 100`, `semicolons: "asNeeded"`, single quotes in JS/TS,
    double quotes in JSX, trailing commas `es5`, `attributePosition: multiline`.
  - `organizeImports.enabled: false`; do not reformat unrelated imports.
- `clients/tsconfig.base.json`: `strictNullChecks: true`, `noImplicitAny: false`,
  `noUnusedLocals: false`, `jsx: react-jsx`, `module: Preserve`, `target: es2020`,
  `moduleResolution: Bundler`, `removeComments: false` (JSDoc retained).
- `clients/tsconfig.json` adds `noUncheckedIndexedAccess: true` and paths
  `app/* → ./packages/app/*`, `@my/ui/* → ./packages/ui/*`.
- Path aliases must be mirrored in `clients/apps/expo/babel.config.js` (`app`, `@my/ui`) and
  `clients/apps/next/next.config.js` (`react-native → react-native-web`,
  `react-native-svg → @tamagui/react-native-svg`,
  `react-native-safe-area-context → ./shims/react-native-safe-area-context.js`).
- `clients/apps/next/next.config.js` sets `typescript.ignoreBuildErrors: true`, so a green
  `yarn web:prod` does **not** prove type safety. Always run:
  `cd clients && yarn tsc --noEmit -p apps/next/tsconfig.json` and check errors in touched files.
- `clients/vitest.config.mts` uses `singleThread: true`; only two stale smoke tests currently exist
  (`clients/apps/next/__tests__/build.test.ts`, `dev.test.ts`). Add focused tests for new logic.
- `clients/.prettierrc` is a legacy starter leftover; **Biome wins**.

## Backend (`backend/`)

- `backend/tsconfig.json`: `strict: true`, `ES2022` / `NodeNext`, `rootDir: src`, `outDir: dist`,
  `resolveJsonModule: true`, `types: ["node"]`, excludes `src/**/*.test.ts`.
- Relative ESM imports must include `.js`. `npm run typecheck` gates `npm test` and `npm run build`.
