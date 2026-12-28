# i18n & Product Copy

## Actual implementation (code wins over drafts)

- i18n lives in `clients/packages/ui/src/i18n/`: `core.ts` (`initI18n`), `index.tsx`,
  `locales/{index,en,tr}.ts`, `locale.ts`, `locale.native.ts`.
- `UI_LANGUAGES = ['en','tr']`; English is bundled as SSR fallback, Turkish lazy-loads via dynamic
  `import('./tr')`. Language is stored in `localStorage` under `ui-language`; `setUILanguage()`
  updates `<html lang>`, storage, and i18next; `useUILanguage()` exposes
  `{ language, setLanguage, toggleLanguage }`.
- `clients/packages/ui/src/index.tsx` and `clients/packages/app/provider/index.tsx` both call
  `initI18n()` (guarded by `i18nInitialized` in the latter).
- `clients/apps/next/app/layout.tsx` sets `<html lang="tr">`.
- `useTranslation()` is currently used only in `clients/packages/ui/src/components/common/*`
  (`LeShareButton.tsx`, `LeDialog.tsx`, `LeDatepicket.tsx`, `hook-form/LeStatusSelect.tsx`,
  `LeAccessGuard.tsx`, `LeToastProvider.tsx`). `clients/packages/ui/src/i18n/locales/{en,tr}.ts`
  contain only `common.{welcome,cancel,save,close,loading}`.

## Rules for new work

- Generated Stitch features (`clients/packages/app/features/**`, `clients/packages/ui/src/components/**`)
  currently use **hardcoded Turkish** copy; do not invent `clients/packages/core/src/i18n/tr.json`
  (it does not exist — that path is stale in `design/ak_ve_kodlama_mant_mimari_not.md` and
  `docs/stitch-html-to-components.md` §7).
- Prefer adding keys to `clients/packages/ui/src/i18n/locales/{en,tr}.ts` and using `useTranslation()`
  for new common UI text; keep generated feature copy consistent with the existing Turkish tone until
  a dedicated migration is approved.
- Product terminology (from `design/township_pazar_tasar_m_sistemi.md`): imperative Turkish labels
  (`Sepete Ekle`, `Paketleri İncele`), `Yeşil Para (T-Cash)`, `Altın Sikke`, `Ambar Malzemesi`;
  prices `240,00 TL` / `1.450,00 TL` with `tabular-nums`.
- Backend error messages are currently Turkish strings in `backend/src/shared/errors.ts` and route
  validators; backend identifiers, file names, and API paths are English.
