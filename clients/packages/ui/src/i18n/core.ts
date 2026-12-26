import { useEffect } from 'react'
import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import { getDeviceLocale } from './locale'
import { loadUILanguage, resources, UI_LANGUAGES, type UILanguage } from './locales'

export { i18n }

const STORAGE_KEY = 'ui-language'
const DEFAULT_LANGUAGE: UILanguage = 'en'
const loadedLanguages = new Set<UILanguage>([DEFAULT_LANGUAGE])

function getStoredLanguage(): UILanguage | null {
  if (typeof localStorage === 'undefined') return null
  const value = localStorage.getItem(STORAGE_KEY)
  return (UI_LANGUAGES as readonly string[]).includes(value ?? '') ? (value as UILanguage) : null
}

function detectLocaleLanguage(): UILanguage | null {
  const locale = getDeviceLocale()
  const primary = locale?.split('-')[0]?.toLowerCase()
  if (!primary) return null
  return (UI_LANGUAGES as readonly string[]).includes(primary) ? (primary as UILanguage) : null
}

async function ensureUILanguageResources(lang: UILanguage) {
  if (loadedLanguages.has(lang)) return
  try {
    const translation = await loadUILanguage(lang)
    if (translation) {
      i18n.addResourceBundle(lang, 'translation', translation, true, true)
      loadedLanguages.add(lang)
      if (i18n.language === lang) i18n.changeLanguage(lang)
    }
  } catch {
    // Keep fallback language.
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
      react: { useSuspense: false },
    })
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
    localStorage.setItem(STORAGE_KEY, lang)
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
    } else {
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
