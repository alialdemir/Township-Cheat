// Type declarations for LeIcon - resolved by TypeScript before platform-specific files
declare module './LeIcon' {
  export interface LeIconProps {
    src: string
    width?: number
    height?: number
    size?: number | string
    color?: string
    stroke?: string
    style?: any
    onPress?: () => void
    label?: string
  }
  export const LeIcon: React.FC<LeIconProps>
}
