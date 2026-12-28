import type { ReactNode } from 'react'
import type { Token } from 'tamagui'

export interface LeIconProps {
  src: string
  width?: number
  height?: number
  size?: number | string | Token
  color?: string
  stroke?: string
  style?: React.CSSProperties
  onPress?: () => void
  label?: string
}

// @ts-ignore – resolved at runtime by bundler (platform-specific .web/.native files)
const LeIconModule: { LeIcon: React.FC<LeIconProps> } = require('./LeIcon')

export const LeIcon = LeIconModule.LeIcon
