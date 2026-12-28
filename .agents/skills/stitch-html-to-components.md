# Stitch HTML → Components

Canonical operational skill for Township-Cheat's Stitch pipeline. Source prompt:
`docs/stitch-html-to-components.md`; design spec: `design/township_pazar_tasar_m_sistemi.md`;
route inventory: `design/stitch-map.json`; generator: `python/stitch2tamagui.py` (v15).

## Hard rules

1. **Frozen:** never rewrite or touch `LandingHeader`
   (`clients/packages/ui/src/components/landing/landing-header.tsx`) or `Landing.Footer`
   (`clients/packages/ui/src/components/landing/footer.tsx`). Note that
   `docs/stitch-html-to-components.md` calls the header `landing/header.tsx` / `Landing.Header` —
   the real file and export name win.
2. No `components/` folder inside `clients/packages/app/features/**`; dependency direction
   `app → ui` only, `@my/ui` must never import from `packages/app`.
3. kebab-case filenames, PascalCase component names, named exports through barrels;
   `default export` **only** in Next `page.tsx` (and Expo route files).
4. `'use client'` as the first line of interactive files; section files ≤ ~150 lines;
   feature pages ~40–60 lines; never one 670-line component.
5. Strip `light-`/`dark-` prefixes from Tailwind classes; map font combinations to
   `Core.T v=... tone=...`; map text colors through static `TONE_CLASS` entries (never
   `text-${color}` / `bg-${variant}`); ban `$`-prefixed inline Tamagui tokens; remove
   `data-stitch-*` and Tailwind CDN `<script>`/`<style>` blocks; extract base64 images to
   `clients/apps/next/public/icons/`.
6. Replace raw `<div>/<span>/<h1>/<button>/<a>` with `Core.*` + `Image`; use
   `Core.Pressable`/`Core.Button` with `goTo()` from `use-section-scroll.ts` and keep
   `cursor:'pointer'`. Add justified `biome-ignore` only for semantic `role` warnings.
7. **Conflict order:** `docs/stitch-html-to-components.md` §7 overrides
   `design/ak_ve_kodlama_mant_mimari_not.md` on prefixes, `Core.Icon`, and i18n file paths;
   real files always win over drafts. i18n lives in `clients/packages/ui/src/i18n/`, **not**
   `packages/core/src/i18n/tr.json`.

## Output locations

```text
clients/packages/ui/src/components/<feature>/<kebab-case-section>.tsx
clients/packages/app/features/<feature>/<feature>-page.tsx
clients/packages/app/features/<feature>/use-section-scroll.ts
clients/apps/next/app/<route>/page.tsx
clients/apps/expo/app/<route>.tsx            (mandatory dual-platform parity)
clients/apps/next/public/icons/              (extracted base64 assets)
```

## Verification

```bash
cd clients
yarn biome check packages/app/features/<feature> packages/ui/src/components
yarn tsc --noEmit -p apps/next/tsconfig.json
yarn build
cd apps/next && yarn next build
```
