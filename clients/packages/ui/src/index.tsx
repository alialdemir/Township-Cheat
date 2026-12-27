export * from 'tamagui'
export { config, type Conf } from '@my/config'
export * from './SwitchThemeButton'
export * as Core from './components/core'
export * as Common from './components/common'
export * as Landing from './components/landing'
export * from './i18n'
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
export type { GoToProps, RefProps, SectionKey, SelectProps } from './components/landing/types'

// type augmentation for tamagui custom config
import type { Conf } from '@my/config'
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
export * as Home from './components/home'
export * as TcashCoins from './components/tcash-coins'
export * as MiniCart from './components/mini-cart'
export * as HomeCompactOpen from './components/home-compact-open'
export * as Download from './components/download'
