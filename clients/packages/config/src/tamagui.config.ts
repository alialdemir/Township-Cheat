import { createTamagui, createFont } from '@tamagui/web'
import { bodyFont, headingFont } from './fonts'
import { animationsApp } from './animationsApp'
import { themes } from './themes'
import { defaultConfig } from '@tamagui/config/v5'

const monoFont = createFont({
  family: 'ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace',
  size: bodyFont.size,
  lineHeight: bodyFont.lineHeight,
  weight: bodyFont.weight,
  letterSpacing: bodyFont.letterSpacing,
  face: bodyFont.face,
})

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
  // The v5 default config enables `onlyAllowShorthands`, which rejects every longhand
  // style prop (backgroundColor, alignItems, paddingHorizontal, ...) at the type level.
  // The codebase relies on longhand props, so keep both longhand and shorthand allowed.
  settings: {
    ...defaultConfig.settings,
    onlyAllowShorthands: false,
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
