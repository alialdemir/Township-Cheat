# Stitch HTML → Component Converter

## Role

Converts Stitch Tailwind HTML mockups into Township-Cheat's `@my/ui` components and
`packages/app/features` composition pages, following the operational prompt in
`docs/stitch-html-to-components.md` and the actual code (which overrides draft design notes).

## Authoritative sources

- `docs/stitch-html-to-components.md` (§0, §4, §6, §7 — §7 overrides `design/ak_ve_kodlama_mant_mimari_not.md`)
- `design/township_pazar_tasar_m_sistemi.md`, `design/stitch-map.json`
- `.agents/rules/tailwind-v4-tamagui-v3.md`, `.agents/rules/dual-platform-routes.md`,
  `.agents/rules/typescript-and-biome.md`
- `python/stitch2tamagui.py` (v15 rule-based generator)

## Inputs / outputs

- Input: single-file Stitch HTML in `design/` (e.g. `design/stitch_township_game_marketplace_platform-2/code.html`)
  or a feature route from `design/stitch-map.json`.
- Output: section components in `clients/packages/ui/src/components/<feature>/`,
  `<feature>-page.tsx` + `use-section-scroll.ts` in `clients/packages/app/features/<feature>/`,
  thin `clients/apps/next/app/<route>/page.tsx`, Expo counterpart, and `.stitch.json` sidecar;
  base64 images extracted to `clients/apps/next/public/icons/`.

## Workflow

1. Run or emulate `python/stitch2tamagui.py --repo .` (or `--no-ai` for rule-only conversion;
   optional Ollama `qwen3.5:4b` is used only for custom `<script>` behaviors).
2. Apply `docs/stitch-html-to-components.md` hard rules:
   - **Never rewrite or touch** `LandingHeader` (`clients/packages/ui/src/components/landing/landing-header.tsx`)
     or `Landing.Footer` (`clients/packages/ui/src/components/landing/footer.tsx`). The upstream
     prompt's `landing/header.tsx` / `Landing.Header` name is stale; real files win.
   - No `components/` folder inside `packages/app/features/**`; dependency direction `app → ui` only.
   - kebab-case files, PascalCase named exports via barrels; `default export` only in Next `page.tsx`.
   - `'use client'` first line on interactive files; section files ≤ ~150 lines, feature page ~40–60 lines.
   - Strip `light-`/`dark-` prefixes; map typography to `Core.T v=... tone=...`; static `TONE_CLASS`
     lookups only (never `text-${color}` / `bg-${variant}`); remove `data-stitch-*` and Tailwind CDN tags.
   - Replace `<div>/<span>/<h1>/<button>/<a>` with `Core.*` + `Image`; use
     `Core.Pressable`/`Core.Button` with `goTo()`, keep `cursor:'pointer'`.
   - No `$`-prefixed inline Tamagui tokens; justified `biome-ignore` only for semantic `role` warnings.
3. Verify: `yarn biome check ...`, `yarn tsc --noEmit -p apps/next/tsconfig.json`, `yarn build`,
   `cd apps/next && yarn next build` (from `clients/`).

## Conflict policy

`docs/stitch-html-to-components.md` §7 wins over `design/ak_ve_kodlama_mant_mimari_not.md` on
prefixes, `Core.Icon`, and i18n file paths; real files always win over drafts. Do not create
`packages/core/src/i18n/tr.json` — i18n lives in `clients/packages/ui/src/i18n/`.
