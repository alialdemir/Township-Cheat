import en from './en'

export const UI_LANGUAGES = ['en', 'tr'] as const

export type UILanguage = (typeof UI_LANGUAGES)[number]

type Translation = Record<string, unknown>

/**
 * English is the server-rendered/fallback language, so it stays in the initial bundle.
 * Other locales are loaded on demand (same pattern as LangueEdu).
 */
export const resources = {
  en: { translation: en },
} as const

const loaders: Record<UILanguage, () => Promise<{ default: Translation }>> = {
  en: async () => ({ default: en as Translation }),
  tr: () => import('./tr'),
}

const loaded = new Set<UILanguage>(['en'])

export async function loadUILanguage(lang: UILanguage): Promise<Translation | undefined> {
  if (loaded.has(lang)) return undefined
  const translation = (await loaders[lang]()).default
  loaded.add(lang)
  return translation
}
