# Frontend Feature Pipeline (Next + Expo)

Build a complete Township-Cheat feature across `clients/apps/next`, `clients/apps/expo`, and shared
`clients/packages/*`. See `.agents/rules/dual-platform-routes.md`,
`.agents/rules/tailwind-v4-tamagui-v3.md`, `.agents/rules/typescript-and-biome.md`.

## Steps

1. **Check existing assets first.** Search `clients/packages/ui/src/components/` and
   `clients/packages/app/features/` for an existing section/component; extend via props rather than
   duplicating. Never touch `LandingHeader` (`landing-header.tsx`) / `Landing.Footer` (`footer.tsx`).
2. **Tokens & primitives.** Use bare semantic Tailwind v4 classes (`bg-surface`,
   `text-on-surface-variant`, `border-outline-variant`, `tabular-nums`) through `Core.*` primitives
   and static lookup maps in `clients/packages/ui/src/components/core/`.
3. **Sections.** Add ≤ 150-line section components in `clients/packages/ui/src/components/<feature>/`;
   string-literal classes only (Tailwind v4 `@source` scanning); no `$` tokens, no shadows,
   no `light-`/`dark-` prefixes, no raw HTML tags.
4. **Feature composition.** `clients/packages/app/features/<feature>/<feature>-page.tsx`
   (~40–60 lines) + `use-section-scroll.ts` (`goTo(id)`); `'use client'` first line; named exports;
   add to `clients/packages/app/index.ts`.
5. **Barrel exports.** Add the new section namespace/export to
   `clients/packages/ui/src/index.tsx` (namespace exports such as `export * as <Feature>`).
6. **Both platform routes.**
   - `clients/apps/next/app/<route>/page.tsx`: thin Server Component, metadata, `export default`,
     renders `<FeaturePage />`; do not edit root `layout.tsx` unless required.
   - `clients/apps/expo/app/<route>.tsx`: Expo Router counterpart with `<Stack.Screen options>` if
     needed. Currently Expo has only starter routes — every new Next route needs its Expo twin.
7. **API data (when needed).** Follow `.agents/skills/frontend-api-chain.md`; do not invent
   `/api/v1/*` endpoints (see `backend/src/app.ts` for the real `/api/*` surface).
8. **Verify.**
   ```bash
   cd clients
   yarn biome check packages/app/features/<feature> packages/ui/src/components
   yarn tsc --noEmit -p apps/next/tsconfig.json
   yarn build
   yarn web:prod
   ```

## Checklist

- [ ] Reused existing components; no `components/` dir inside `packages/app/features`
- [ ] `app → ui` direction intact; header/footer untouched
- [ ] Literal semantic classes, static lookup maps, no `$` inline tokens or shadows
- [ ] Next + Expo route parity; no dead `#` links
- [ ] Biome clean; explicit `tsc --noEmit` clean (`ignoreBuildErrors: true` in Next config)
