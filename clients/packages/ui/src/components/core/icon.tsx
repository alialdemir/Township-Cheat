'use client'

import { Text } from '@tamagui/tailwind'
import { TONE_CLASS, type Tone } from './typography'

export type IconColor = Tone

export type IconProps = {
  name: string
  size?: number
  color?: IconColor
}

export const Icon = ({ name, size = 16, color = 'on-surface' }: IconProps) => (
  <Text
    aria-hidden
    className={TONE_CLASS[color]}
    style={{
      fontFamily: "'Material Symbols Outlined'",
      fontSize: size,
      lineHeight: `${size}px`,
      width: size,
      overflow: 'hidden',
    }}
  >
    {name}
  </Text>
)
