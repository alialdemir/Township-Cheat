// src/hooks/use-is-mobile.ts
'use client'

import { useMedia } from 'tamagui'
import { Platform } from 'react-native'
import { useEffect, useState } from 'react'

export const useIsMobile = () => {
  const media = useMedia()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Native apps are always the mobile layout.
  // On web, `sm` is a min-width breakpoint (>= 640px), so "mobile" is the inverse.
  if (Platform.OS !== 'web') return true
  if (!mounted) return false // SSR'da default desktop göster
  return !media.sm
}
