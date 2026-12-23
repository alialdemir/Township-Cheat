'use client'

import React from 'react'
import { Image, Text, XStack, YStack } from 'tamagui'

type Props = {
  size?: number
  showText?: boolean
  subtitle?: string
  name?: string
}

export function BrandLogo({ size = 44, showText = true, subtitle, name = 'Township Market' }: Props) {
  return (
    <XStack items="center" gap="$3">
      <Image
        source={{ uri: '/icons/logo.jpeg' }}
        width={size}
        height={size}
        borderRadius={Math.max(10, Math.round(size * 0.22))}
      />
      {showText ? (
        <YStack gap="$1">
          <Text fontFamily="$heading" fontSize={Math.max(18, Math.round(size * 0.5))} fontWeight="700" color="$green10" letterSpacing={-0.3}>
            {name}
          </Text>
          {subtitle ? (
            <Text fontSize={12} color="$color10">
              {subtitle}
            </Text>
          ) : null}
        </YStack>
      ) : null}
    </XStack>
  )
}
