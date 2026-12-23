import { createV5Theme } from '@tamagui/config/v5'
import { v5ComponentThemes } from '@tamagui/themes/v5'
import {
  blue,
  blueDark,
  gray,
  grayDark,
  green,
  greenDark,
  orange,
  orangeDark,
  purple,
  purpleDark,
  red,
  redDark,
  yellow,
  yellowDark,
} from '@tamagui/colors'

/**
 * Kasaba Pazarı Brand Colors
 * Harvest Amber / Warm Paper / Orchard Green
 */
export const BRAND = {
  primary: '#F5A623',
  primaryDeep: '#835500',
  primaryLight: '#FFD27A',

  secondary: '#F7F4EA',
  secondaryDark: '#EAE5D8',

  yellow: '#F5A623',
  orange: '#D98B17',
  green: '#39834D',
  red: '#A33B2C',

  background: '#FFFDF7',
  surface: '#FFFFFF',
  surfaceBand: '#F7F4EA',
  surfaceHero: '#F2DB9F',

  text: '#292719',
  textMuted: '#635F53',
  border: '#EAE5D8',
}

/**
 * Light Palette
 */
const lightPalette = [
  '#FFFDF7',
  '#F7F4EA',
  '#F2DB9F',
  '#EAE5D8',
  '#D8CFB9',
  '#B9AE94',
  '#95896D',
  '#835500',
  '#694500',
  '#493A20',
  '#292719',
  '#1D1B12',
]

/**
 * Dark Palette
 */
const darkPalette = [
  '#17160F',
  '#201F17',
  '#29271D',
  '#383526',
  '#504B39',
  '#70694F',
  '#978C6C',
  '#C0B18B',
  '#DCCDA9',
  '#EEE4CB',
  '#FFF8E8',
  '#FFFFFF',
]

/**
 * Accent - Light
 */
const accentLight = {
  accent1: '#FFF8E8',
  accent2: '#FFF1D5',
  accent3: '#FFE7B5',
  accent4: '#FFDA91',
  accent5: '#FFCA69',
  accent6: '#F9B83E',
  accent7: '#F5A623',
  accent8: '#F5A623',
  accent9: '#D98B17',
  accent10: '#835500',
  accent11: '#694500',
  accent12: '#292719',
}

/**
 * Accent - Dark
 */
const accentDark = {
  accent1: '#241B0D',
  accent2: '#33250F',
  accent3: '#493310',
  accent4: '#624515',
  accent5: '#805B1D',
  accent6: '#A87521',
  accent7: '#D18E26',
  accent8: '#F5A623',
  accent9: '#FFD27A',
  accent10: '#FFE1A6',
  accent11: '#FFEBC8',
  accent12: '#FFF8E8',
}

/**
 * Build Themes
 */
const builtThemes = createV5Theme({
  darkPalette,
  lightPalette,

  componentThemes: v5ComponentThemes,

  accent: {
    light: accentLight,
    dark: accentDark,
  },

  childrenThemes: {
    gray: {
      light: gray,
      dark: grayDark,
    },
    blue: {
      light: blue,
      dark: blueDark,
    },
    red: {
      light: red,
      dark: redDark,
    },
    yellow: {
      light: yellow,
      dark: yellowDark,
    },
    green: {
      light: green,
      dark: greenDark,
    },
    orange: {
      light: orange,
      dark: orangeDark,
    },
    purple: {
      light: purple,
      dark: purpleDark,
    },
  },
})

export type Themes = typeof builtThemes

export const themes: Themes = builtThemes as any

export { BRAND }
