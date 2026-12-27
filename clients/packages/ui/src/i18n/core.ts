import { useEffect } from 'react'
import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import { loadUILanguage, resources, UI_LANGUAGES, type UILanguage } from './locales'
import { getDeviceLocale } from './locale'
import { UI_LANGUAGE_KEY } from '@my/core'

export { i18n }

const DEFAULT_LANGUAGE: UILanguage = 'en'

function getStoredLanguage(): UILanguage | null {
  if (typeof localStorage === 'undefined') return null
  const value = localStorage.getItem(UI_LANGUAGE_KEY)
  return (UI_LANGUAGES as readonly string[]).includes(value ?? '') ? (value as UILanguage) : null
}

export function getLocalePrimaryTag(): string | null {
  const locale = getDeviceLocale()
  if (!locale) return null
  const primary = locale.split('-')[0]?.toLowerCase()
  return primary || null
}

function detectLocaleLanguage(): UILanguage | null {
  const primary = getLocalePrimaryTag()
  if (!primary) return null
  const match = (UI_LANGUAGES as readonly string[]).find((l) => l === primary)
  return (match as UILanguage) ?? null
}

const loadedLanguages = new Set<UILanguage>([DEFAULT_LANGUAGE])

async function ensureUILanguageResources(lang: UILanguage) {
  if (loadedLanguages.has(lang)) return
  try {
    const translation = await loadUILanguage(lang)
    if (translation) {
      i18n.addResourceBundle(lang, 'translation', translation, true, true)
      loadedLanguages.add(lang)
      // Refresh subscribers that rendered with the fallback while the chunk was loading.
      if (i18n.language === lang) i18n.changeLanguage(lang)
    }
  } catch {
    // Missing chunk: keep i18next's English fallback instead of breaking the page.
  }
}

export function initI18n(): typeof i18n {
  if (!i18n.isInitialized) {
    const initialLanguage = getStoredLanguage() ?? detectLocaleLanguage() ?? DEFAULT_LANGUAGE
    i18n.use(initReactI18next).init({
      resources,
      lng: initialLanguage,
      fallbackLng: DEFAULT_LANGUAGE,
      supportedLngs: [...UI_LANGUAGES],
      interpolation: { escapeValue: false },
      returnObjects: true,
      react: {
        useSuspense: false,
      },
    })
    // Server rendering always uses English. On the client, fetch the saved/device locale
    // in the background; until it arrives i18next renders the English fallback.
    if (typeof window !== 'undefined') void ensureUILanguageResources(initialLanguage)
  }
  return i18n
}

function syncDocumentLang(lang: string) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang
  }
}

export function setUILanguage(lang: UILanguage) {
  void ensureUILanguageResources(lang)
  initI18n().changeLanguage(lang)
  syncDocumentLang(lang)
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(UI_LANGUAGE_KEY, lang)
  }
}

export function useUILanguage() {
  const { i18n: i18nInstance } = useTranslation()
  const language: UILanguage = (UI_LANGUAGES as readonly string[]).includes(i18nInstance.language)
    ? (i18nInstance.language as UILanguage)
    : DEFAULT_LANGUAGE

  useEffect(() => {
    const stored = getStoredLanguage()
    if (stored && stored !== language) {
      setUILanguage(stored)
    } else if (stored === null) {
      syncDocumentLang(language)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    language,
    setLanguage: setUILanguage,
    toggleLanguage: () => {
      const currentIndex = UI_LANGUAGES.indexOf(language)
      const nextLanguage = UI_LANGUAGES[(currentIndex + 1) % UI_LANGUAGES.length]
      setUILanguage(nextLanguage)
    },
  }
}

export const LANGUAGE_NAMES: Record<UILanguage, string> = {
  en: 'English',
  tr: 'Türkçe',
}
