export * from 'tamagui'
export { config, type Conf } from '@my/config'
export * from './SwitchThemeButton'
export * as Core from './components/core'
export * as Common from './components/common'
export { Header, type HeaderProps } from './components/header'
export { CartProvider, useCart } from './components/cart/cart-store'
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
export * as HomeCompact from './components/home-compact'
export * as HomeCompactOpen2 from './components/home-compact-open-2'
export * as Referral from './components/referral'
export * as OrderSuccess from './components/order-success'
export * as Checkout from './components/checkout'
export * as DesktopApp from './components/desktop-app'
export * as DesktopAppSetup from './components/desktop-app-setup'
export * as DesktopAppMobileSync from './components/desktop-app-mobile-sync'
export * as DesktopAppFaq from './components/desktop-app-faq'
export * as Login from './components/login'
export * as Search from './components/search'
export * as MiniCart2 from './components/mini-cart-2'
export * as CookieConsent from './components/cookie-consent'
export * as Marketplace from './components/marketplace'
export * as AutomationBarn from './components/automation-barn'
export * as AutomationBarnSync from './components/automation-barn-sync'
export * as AutomationFactoryDetail from './components/automation-factory-detail'
export * as AutomationFactoriesTable from './components/automation-factories-table'
export * as AutomationFactories from './components/automation-factories'
export * as AutomationLogistics from './components/automation-logistics'
export * as AutomationFarming from './components/automation-farming'
export * as Cart from './components/cart'
export * as Community from './components/community'
export * as Download2 from './components/download-2'
export * as WikiAchievements from './components/wiki-achievements'
export * as Wiki from './components/wiki'
export * as ComingSoon from './components/coming-soon'
export * as Legal from './components/legal'
export * as Categories from './components/categories'
export * as Coupons from './components/coupons'
export * as Products from './components/products'
