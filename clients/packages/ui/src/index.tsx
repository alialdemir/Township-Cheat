export * from 'tamagui'
export { config, type Conf } from '@my/config'
export * from './SwitchThemeButton'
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

// type augmentation for tamagui custom config
import type { Conf } from '@my/config'
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
