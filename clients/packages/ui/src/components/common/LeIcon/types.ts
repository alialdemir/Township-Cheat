import type { Token } from 'tamagui'

export interface LeIconProps {
  src: string
  width?: number
  height?: number
  size?: number | string | Token
  color?: string
  style?: React.CSSProperties
  stroke?: string
  onPress?: () => void
  label?: string
}

export declare const LeIcon: React.FC<LeIconProps>
