'use client'

import React from 'react'
import { Button, Text, type ButtonProps } from 'tamagui'

type Props = ButtonProps & {
  label: string
  tone?: 'primary' | 'outline' | 'ghost'
}

export function BrandButton({ label, tone = 'primary', ...props }: Props) {
  const primary = tone === 'primary'
  const outline = tone === 'outline'
  return (
    <Button
      size="$4"
      borderRadius="$10"
      bg={primary ? '$green9' : outline ? '$background' : 'transparent'}
      borderWidth={outline ? 1 : 0}
      borderColor={outline ? '$green8' : 'transparent'}
      hoverStyle={primary ? { bg: '$green10' } : { bg: '$green2' }}
      pressStyle={{ opacity: 0.92 }}
      {...props}
    >
      <Text fontWeight="700" color={primary ? 'white' : '$green10'}>
        {label}
      </Text>
    </Button>
  )
}
