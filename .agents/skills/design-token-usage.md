# Design Token Usage

Authoritative sources: `design/township_pazar_tasar_m_sistemi.md`,
`clients/packages/config/src/{themes.ts,fonts.ts,tamagui.config.ts}`,
`clients/packages/ui/src/components/core/{layout,typography,surface,button}.tsx`.

## Roles (kebab-case in `themes.ts`)

| Role | Light | Dark |
| --- | --- | --- |
| `primary` | `#006A38` | `#70DC93` |
| `on-primary` | `#FFFFFF` | `#00391B` |
| `primary-container` | `#008648` | — |
| `secondary` | `#904D00` | — |
| `secondary-container` | `#FE932C` | — |
| `tertiary` | `#BA0035` | — |
| `error` | `#BA1A1A` | — |
| `surface-container-low` | `#EFF5ED` | — |
| `surface-container` | `#EAF0E7` | — |
| `on-surface` | `#171D18` | — |
| `on-surface-variant` | `#3E4A40` | — |
| `outline-variant` | `#BDCABD` | — |
| `success` / `warning` / `info` | `#006A38` / `#904D00` / `#0369A1` | — |

Use as literal Tailwind classes: `bg-primary`, `text-on-primary`, `border-outline-variant`,
`bg-surface-container-low`. Design is light mode by default, **no shadows or glassmorphism**;
1 px `outline-variant` borders and 2 px `on-surface` nav divider.

## Typography

- `DM Sans`: `display-lg` 44/48/-1 (`display-lg-mobile` 30/34/-0.5), `headline-lg` 28/34/-0.5,
  `headline-md` 22/28/-0.3, `title-lg` 18/24/-0.2, `title-md` 16/22, `body-lg` 16/24,
  `body-md` 14/20, `label-lg` 14/20, `label-md` 12/16/0.2, `label-sm` 12/14/0.3.
- `JetBrains Mono` `mono-md` 14/20 with `tabular-nums` for prices (`240,00 TL`), quantities, codes.
- Map via `Core.T v=... tone=...` and static `TYPE` / `TONE_CLASS` maps; never dynamic strings.

## Spacing, shape, motion

- Spacing: 4 / 8 / 16 / 24 / 32 + `section:48`, `page-margin:24`, `gutter-xs..xl`;
  max width 1280 px, 4-column grid (280 px filter column + 3-column item grid).
- Radii: `sm:4`, default `8`, `md:12`, `lg:16`; interactive pills `9999px`.
- Motion: 100 ms ease-out state change, 220 ms cubic-bezier(0.2,0,0,1) enter, 150 ms exit;
  respect `prefers-reduced-motion`.

## Known repo drift (report, don't copy)

- `clients/apps/next/app/layout.tsx` loads Google Fonts Karla + Source Serif 4, not DM Sans /
  JetBrains Mono; `clients/apps/expo/app/_layout.tsx` still loads starter Inter.
- `clients/packages/ui/src/components/landing/hero.tsx:31` has invalid
  `style={{ color: "on-primary" }}` and `shadow-lg` classes.
- `design/ak_ve_kodlama_mant_mimari_not.md` drafts camelCase roles and `$onSurface` inline tokens —
  both conflict with real `themes.ts` and `.agents/rules/tailwind-v4-tamagui-v3.md`.
