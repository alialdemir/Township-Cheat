import React from 'react'
import { XStack } from 'tamagui'

interface LeOverlayProps {
  onPress?: () => void
}

export const LeOverlay = React.memo(({ onPress }: LeOverlayProps) => (
  <XStack
    position="absolute"
    top={0}
    left={0}
    right={0}
    width="100%"
    height="100vh"
    bottom={0}
    backgroundColor="rgba(0,0,0,0.6)"
    zIndex={998}
    onPress={onPress}
  />
))
