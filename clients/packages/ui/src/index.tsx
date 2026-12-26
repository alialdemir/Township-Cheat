export * from 'tamagui'
export * from '@tamagui/toast'
export * from './MyComponent'
export { config, type Conf } from '@my/config'
export * from './CustomToast'
export * from './SwitchThemeButton'
export * from './SwitchRouterButton'
export * from './GalleryImage'
export * from './components'
export * as Core from './components/core'
export type {
  BoxProps,
  ButtonProps,
  ButtonSize,
  ButtonVariant,
  IconColor,
  IconProps,
  Tone,
  TypographyVariant,
} from './components/core'
export * from './utils'

// type augmentation for tamagui custom config
import type { Conf } from '@my/config'
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
