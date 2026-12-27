import * as Localization from 'expo-localization'

export function getDeviceLocale(): string | null {
  try {
    return Localization.getLocales()[0]?.languageTag ?? null
  } catch {
    return null
  }
}