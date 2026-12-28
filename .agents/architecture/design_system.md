# Design System (implemented vs spec)

Canonical spec: `design/township_pazar_tasar_m_sistemi.md`. Implemented tokens:
`clients/packages/config/src/{themes.ts,fonts.ts,tamagui.config.ts}`. Operational conversion rules:
`docs/stitch-html-to-components.md`. See `.agents/skills/design-token-usage.md`.

## Principles

- Light mode default; **no shadows or glassmorphism**; 1 px `outline-variant` borders and 2 px
  `on-surface` bottom line for navigation.
- Bare kebab-case semantic roles consumed as **literal Tailwind v4 classes** through
  `@tamagui/tailwind` `View`/`Text` and `Core.*` primitives with static lookup tables
  (`TONE_CLASS`, `TYPE`, `BUTTON_VARIANTS`, `SIZES`).
- `Core.T v=... tone=...` for typography (DM Sans + JetBrains Mono `mono-md` `tabular-nums`);
  `Core.Button variant="primary" | "secondary" | "outline" size="sm" | "lg" | "block"`.
- Spacing 4/8/16/24/32 + `section:48`, `page-margin:24`; max 1280 px, 4-column grid
  (280 px filter column + 3-column item grid); radii `sm:4`, `8`, `md:12`, `lg:16`, pills `9999px`.
- Motion: 100 ms state, 220 ms enter, 150 ms exit, `prefers-reduced-motion`.
- Turkish imperative product copy (`Sepete Ekle`, `Paketleri İncele`), terminology `Yeşil Para
  (T-Cash)`, `Altın Sikke`, `Ambar Malzemesi`, prices `240,00 TL` with `tabular-nums`.

## Implemented vs drift

| Spec | Actual code |
| --- | --- |
| DM Sans + JetBrains Mono via local fonts | `clients/apps/next/app/layout.tsx` loads Google Fonts Karla + Source Serif 4; Expo loads starter Inter |
| No shadows, no `$` inline tokens | `clients/packages/ui/src/components/landing/hero.tsx:31` has `style={{ color: "on-primary" }}` and `shadow-lg` |
| camelCase roles / `$onSurface` in drafts | `clients/packages/config/src/themes.ts` uses flat kebab-case roles; `$` inline tokens are banned |

`docs/stitch-html-to-components.md` §7 resolves the conflict: real files win over drafts, and
`light-`/`dark-` prefixes plus `$` inline tokens are forbidden in new generated components.
