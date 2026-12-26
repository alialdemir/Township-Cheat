import tr from './tr'

export const UI_LANGUAGES = ['tr'] as const
export type UILanguage = (typeof UI_LANGUAGES)[number]

type Translation = Record<string, unknown>

export const resources = {
  tr: { translation: tr },
} as const

const loaders: Record<UILanguage, () => Promise<{ default: Translation }>> = {
  tr: async () => ({ default: tr as Translation }),
}

const loaded = new Set<UILanguage>(['tr'])

export async function loadUILanguage(lang: UILanguage): Promise<Translation | undefined> {
  if (loaded.has(lang)) return undefined
  const translation = (await loaders[lang]()).default
  loaded.add(lang)
  return translation
}
