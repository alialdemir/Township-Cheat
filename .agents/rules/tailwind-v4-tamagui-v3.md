# Tailwind v4 + Tamagui 3.3.3 Styling

Authoritative sources: `design/township_pazar_tasar_m_sistemi.md`,
`clients/packages/config/src/{themes.ts,fonts.ts,tamagui.config.ts}`,
`clients/packages/ui/src/components/core/{layout,typography,surface,button}.tsx`,
`docs/stitch-html-to-components.md` §4.

## Token system

- Colors are **flat kebab-case semantic roles** in `clients/packages/config/src/themes.ts`:
  `primary`, `on-primary`, `primary-container`, `secondary`, `secondary-container`, `tertiary`,
  `error`, `success`, `warning`, `info`, `background`, `surface`, `surface-container-low`,
  `surface-container`, `on-surface`, `on-surface-variant`, `outline-variant`.
- Consume them as **literal Tailwind v4 utility classes** via `@tamagui/tailwind` `View`/`Text`:
  `bg-surface`, `bg-primary`, `text-on-surface-variant`, `border-outline-variant`, `rounded-card`,
  `px-page-margin`, `gap-gutter-sm`, `tabular-nums`, `font-mono`, `font-heading`.
- `clients/apps/next/app/globals.css` uses `@source "../../../packages/ui/src"` and
  `@source "../../../packages/app"` for literal-class scanning: **classes must be complete string
  literals** so Tailwind can see them.
- Static lookup maps live at the top of `core/*` components (`TONE_CLASS`, `TYPE`,
  `BUTTON_VARIANTS`, `SIZES`); components choose a semantic variant/tone prop, never ad-hoc styles.

## Forbidden

- **No `$`-prefixed inline Tamagui tokens** (`style={{ color: '$onSurfaceVariant' }}` is invalid in
  Tamagui v3 — explicitly banned by `docs/stitch-html-to-components.md`).
- **No `light-` / `dark-` prefixed classes** from Stitch HTML; strip them to bare semantic roles.
- **No dynamic/interpolated class names** (`text-${color}`, `bg-${variant}`) — Tailwind v4 cannot
  scan them and literals are required.
- **No random hex values, arbitrary pixel values, or shadows/glassmorphism**; design uses 1 px
  `outline-variant` borders and a 2 px `on-surface` bottom line for navigation.
- **No inline raw HTML tags** (`<div>`, `<span>`, `<h1>`, `<button>`, `<a>`) in generated
  components — use `Core.View`, `Core.T`, `Core.Pressable`, `Core.Button`, `Core.Icon`, `Image`.
- **No bare role names as CSS colors** (`style={{ color: 'on-primary' }}` is a known bug in
  `clients/packages/ui/src/components/landing/hero.tsx:31`; do not copy it).

## Shape, type & motion

- Radii tokens: `sm:4`, default `8`, `md:12`, `lg:16`, interactive pills `9999px`.
- Typography: `DM Sans` display/headline/body/label scale + `JetBrains Mono` `mono-md` with
  `tabular-nums` for prices, quantities, and order codes (`240,00 TL`, `1.450,00 TL`).
- Motion: 100 ms ease-out state change, 220 ms surface enter, 150 ms exit; respect
  `prefers-reduced-motion`.
- `style` prop is allowed only for genuinely dynamic non-token values (e.g.
  `style={{ cursor: 'pointer' }}`, computed width/height).
