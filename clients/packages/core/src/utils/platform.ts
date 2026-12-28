export const getBrowserOS = (): 'macos' | 'windows' | 'other' => {
  if (typeof navigator === 'undefined') return 'other'

  const ua = navigator.userAgent

  if (/Windows/i.test(ua)) return 'windows'
  if (/Macintosh|Mac OS/i.test(ua)) return 'macos'

  return 'other'
}

export const isMacOrWindows = (): boolean => {
  const os = getBrowserOS()
  return os === 'macos' || os === 'windows'
}