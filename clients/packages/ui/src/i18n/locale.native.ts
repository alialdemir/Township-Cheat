export function getDeviceLocale(): string | null {
  try {
    // expo-localization is optional; keep a safe fallback when not installed.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const Localization = require('expo-localization')
    return Localization?.getLocales?.()?.[0]?.languageTag ?? null
  } catch {
    return null
  }
}
