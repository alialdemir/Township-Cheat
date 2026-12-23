import { createFont } from '@tamagui/web'

const size = {
  1: 11,
  2: 12,
  3: 13,
  4: 14,
  5: 16,
  6: 18,
  7: 20,
  8: 22,
  9: 30,
  10: 42,
  11: 52,
  12: 62,
  13: 72,
  14: 92,
  15: 114,
  16: 134,
} as const

const lineHeight = {
  1: 17,
  2: 18,
  3: 20,
  4: 21,
  5: 24,
  6: 26,
  7: 28,
  8: 30,
  9: 38,
  10: 50,
  11: 62,
  12: 72,
  13: 82,
  14: 102,
  15: 124,
  16: 144,
} as const

const weight = {
  1: '300',
  2: '300',
  3: '400',
  4: '400',
  5: '500',
  6: '500',
  7: '600',
  8: '700',
  9: '700',
  10: '800',
  11: '800',
  12: '900',
  13: '900',
  14: '900',
  15: '900',
  16: '900',
} as const

const letterSpacing = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
  7: 0,
  8: 0,
  9: 0,
  10: 0,
  11: 0,
  12: 0,
  13: 0,
  14: 0,
  15: 0,
  16: 0,
} as const

/**
 * YouTube Sans font for Tamagui.
 *
 * Platform notes:
 * - Web: next/font/local loads woff2 files into a CSS variable.
 *   The `family` string is used as CSS font-family.
 *   Weight is resolved via @font-face rules automatically.
 *
 * - Native: expo-font loads ttf files with specific keys.
 *   The `face` object maps (weight, style) -> expo-font key.
 *   `family` is ignored on native; `face` takes full precedence.
 *
 * The face keys (YouTubeSans-Regular, etc.) must match the keys
 * used in useFonts() on Expo.
 */
export const bodyFont = createFont({
  family: 'YouTubeSans, system-ui, sans-serif',
  size,
  lineHeight,
  weight,
  letterSpacing,
  face: {
    300: { normal: 'YouTubeSans-Light' },
    400: { normal: 'YouTubeSans-Regular' },
    500: { normal: 'YouTubeSans-Medium' },
    600: { normal: 'YouTubeSans-Semibold' },
    700: { normal: 'YouTubeSans-Bold' },
    800: { normal: 'YouTubeSans-Extrabold' },
    900: { normal: 'YouTubeSans-Black' },
  },
})

export const headingFont = createFont({
  family: 'YouTubeSans, system-ui, sans-serif',
  size: {
    ...size,
    6: 15,
  },
  lineHeight,
  weight,
  color: {
    6: '$colorFocus',
    7: '$color',
  },
  transform: {
    6: 'uppercase',
    7: 'none',
  },
  letterSpacing: {
    ...letterSpacing,
    5: 2,
    6: 1,
    7: 0,
    8: -1,
    9: -2,
    10: -3,
    12: -4,
    14: -5,
    15: -6,
  },
  face: {
    300: { normal: 'YouTubeSans-Light' },
    400: { normal: 'YouTubeSans-Regular' },
    500: { normal: 'YouTubeSans-Medium' },
    600: { normal: 'YouTubeSans-Semibold' },
    700: { normal: 'YouTubeSans-Bold' },
    800: { normal: 'YouTubeSans-Extrabold' },
    900: { normal: 'YouTubeSans-Black' },
  },
})
