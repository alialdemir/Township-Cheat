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

  if (Platform.OS !== 'web') return true
  if (!mounted) return false
  return !media.sm
}
