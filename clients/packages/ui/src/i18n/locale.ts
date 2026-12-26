export function getDeviceLocale(): string | null {
  if (typeof navigator === 'undefined') return null
  try {
    return navigator.language ?? null
  } catch {
    return null
  }
}
