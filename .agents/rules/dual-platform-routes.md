# Dual-Platform Routes & Layer Boundaries

Authoritative sources: `docs/stitch-html-to-components.md`, `design/ak_ve_kodlama_mant_mimari_not.md`,
`clients/packages/ui/src/index.tsx`, `clients/apps/next/app/`, `clients/apps/expo/app/`.

## Dependency direction

```text
clients/apps/{next,expo,desktop}  →  clients/packages/app  →  clients/packages/ui  →  @my/config
                                                          →  @my/core, @my/common, @my/query
```

- `packages/ui` **never** imports from `packages/app`.
- Do **not** create a `components/` folder inside `clients/packages/app/features/**`; reusable
  components belong in `clients/packages/ui/src/components/` and are reused via props, not copied.
- Shared app logic lives in `packages/*`; apps contain only their platform router/shell.

## Route parity

- Every user-facing route must exist in **both** `clients/apps/next/app/<route>/page.tsx` and
  `clients/apps/expo/app/<route>.tsx`. Currently Expo only has `_layout.tsx`, `index.tsx`, and
  `user/[id].tsx` (starter leftovers) — adding a Next route without its Expo counterpart is blocked.
- Next `page.tsx` is thin (metadata + rendering `<FeaturePage />`), `export default` is allowed
  **only** in Next `page.tsx` and Expo route files; components/features use named exports.
- `'use client'` is the first line of interactive component/feature files; `page.tsx` stays a Server
  Component where possible.
- No `#` or dead links: unimplemented routes render a `ComingSoonScreen` (planned, not yet present —
  create it under `packages/ui` before introducing placeholder routes).

## Frozen components

- `LandingHeader` (`clients/packages/ui/src/components/landing/landing-header.tsx`) and
  `Landing.Footer` (`clients/packages/ui/src/components/landing/footer.tsx`) are ready:
  **forbidden to rewrite or touch** during Stitch conversion. (`docs/stitch-html-to-components.md`
  lists the header as `landing/header.tsx` / `Landing.Header`; the real file and export name win.)
- `clients/apps/next/app/layout.tsx` owns the provider chain and runtime env script; touch only
  when explicitly required.

## Feature shape

- `clients/packages/app/features/<feature>/<feature>-page.tsx` (~40–60 lines) composes sections;
  `use-section-scroll.ts` handles in-page section navigation (`goTo(id)`).
- Section components in `clients/packages/ui/src/components/<feature>/` are ≤ ~150 lines each;
  never generate a single 670-line component.
- Feature pages are wired into `clients/packages/app/index.ts` / barrel exports, and `@my/ui` exports
  namespaces (`Core`, `Common`, `Landing`, `Home`, `Checkout`, `Wiki`, …) from
  `clients/packages/ui/src/index.tsx`.
