import { initI18n } from './core'

export { I18nextProvider, useTranslation } from 'react-i18next'
export { resources, UI_LANGUAGES, type UILanguage } from './locales'
export {
  i18n,
  initI18n,
  setUILanguage,
  useUILanguage,
  LANGUAGE_NAMES,
  getLocalePrimaryTag,
} from './core'

initI18n()
