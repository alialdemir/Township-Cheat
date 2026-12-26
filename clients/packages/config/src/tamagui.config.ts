import { defaultConfig } from '@tamagui/config/v6'
import { createTamagui, createTokens } from 'tamagui'
import { fonts } from './fonts'
import { themes } from './themes'

/**
 * Tokens aligned with DESIGN.md (spacing + radius). Colors are exposed via themes.
 * Keep default size/zIndex tokens for Tamagui component compatibility.
 */
const tokens = createTokens({
  ...defaultConfig.tokens,
  space: {
    ...((defaultConfig.tokens as any).space ?? {}),
    0: 0,
    1: 4,   // gutter-xs
    2: 8,   // gutter-sm
    3: 12,
    4: 16,  // gutter-md / page-margin mobile rhythm
    5: 20,
    6: 24,  // gutter-lg / page-margin
    7: 28,
    8: 32,  // gutter-xl
    10: 40,
    12: 48, // section
  },
  radius: {
    ...((defaultConfig.tokens as any).radius ?? {}),
    0: 0,
    1: 4,  // sm (static blocks/cards as per system guidance)
    2: 8,  // DEFAULT
    3: 12, // md
    4: 16, // lg
    full: 9999,
  },
})

export const config = createTamagui({
  ...defaultConfig,
  tokens,
  themes,
  fonts,
  settings: {
    ...((defaultConfig as any).settings ?? {}),
    defaultFont: 'body',
    onlyAllowShorthands: false,
  },
})

export default config

type Conf = typeof config
declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}
