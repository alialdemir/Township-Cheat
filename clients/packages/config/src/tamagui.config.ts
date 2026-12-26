import { createTamagui } from '@tamagui/web'
import { defaultConfig } from '@tamagui/config/v6'
import { bodyFont, headingFont, monoFont } from './fonts'
import { animationsApp } from './animationsApp'
import { themes } from './themes'

const spacing = {
  'gutter-xs': 4,
  'gutter-sm': 8,
  'gutter-md': 16,
  'gutter-lg': 24,
  'gutter-xl': 32,
  section: 48,
  'page-margin': 24,
}

const radius = { sm: 4, card: 8, md: 12, lg: 16, full: 9999 }

export const config = createTamagui({
  ...defaultConfig,
  shorthands: {
    ...defaultConfig.shorthands,
    w: 'width',
    h: 'height',
    ai: 'alignItems',
    jc: 'justifyContent',
    br: 'borderRadius',
    animation: 'animation',
  } as const,
  settings: {
    ...defaultConfig.settings,
    onlyAllowShorthands: false,
  },
  tokens: {
    ...defaultConfig.tokens,
    space: { ...defaultConfig.tokens.space, ...spacing },
    radius: { ...defaultConfig.tokens.radius, ...radius },
  },
  animations: animationsApp,
  fonts: {
    body: bodyFont,
    heading: headingFont,
    mono: monoFont,
  },
  themes,
})

export type Conf = typeof config

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
