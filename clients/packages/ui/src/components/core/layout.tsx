'use client'

import type { ComponentProps } from 'react'
import { View } from '@tamagui/tailwind'

export type BoxProps = ComponentProps<typeof View>

export { View }

export const XStack = ({ className = '', ...props }: BoxProps) => (
  <View
    className={`flex-row ${className}`}
    {...props}
  />
)

export const YStack = ({ className = '', ...props }: BoxProps) => (
  <View
    className={`flex-col ${className}`}
    {...props}
  />
)

export const Pressable = ({ className = '', ...props }: BoxProps) => (
  <View
    role="button"
    tabIndex={0}
    className={`press:opacity-80 ${className}`}
    style={{ cursor: 'pointer' }}
    {...props}
  />
)
