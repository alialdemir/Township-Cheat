import { defaultConfig } from '@tamagui/config/v6'
import { createFont, isWeb } from 'tamagui'

/**
 * DM Sans is the primary UI font. JetBrains Mono is used for prices, balances,
 * IDs and other numeric/tabular values (tabular-nums).
 *
 * Web loads fonts via next/font/local in apps/next/app/layout.tsx and exposes
 * CSS variables. Native loads the same font files via expo-font in
 * apps/expo/app/_layout.tsx using the face names below.
 */

const dmSansFamily = isWeb
  ? 'var(--font-dm-sans), "DM Sans", system-ui, -apple-system, sans-serif'
  : 'DMSans_400Regular'

const jetBrainsMonoFamily = isWeb
  ? 'var(--font-jetbrains-mono), "JetBrains Mono", ui-monospace, monospace'
  : 'JetBrainsMono_600SemiBold'

export const headingFont = createFont({
  ...(defaultConfig.fonts.heading as any),
  family: dmSansFamily,
  size: {
    ...(defaultConfig.fonts.heading as any).size,
    1: 12, // label-sm
    2: 14, // body-md / label-md
    3: 16, // title-md / body-lg
    4: 18, // title-lg
    5: 22, // headline-md
    6: 28, // headline-lg
    7: 30, // display-lg-mobile
    8: 44, // display-lg
    // NOTE: do not define `true` token key (Tamagui reserves it)
  },
  lineHeight: {
    ...(defaultConfig.fonts.heading as any).lineHeight,
    1: 16,
    2: 20,
    3: 24,
    4: 24,
    5: 28,
    6: 34,
    7: 34,
    8: 48,
    // NOTE: do not define `true` token key (Tamagui reserves it)
  },
  weight: {
    4: '400',
    5: '500',
    6: '600',
    7: '700',
  },
  letterSpacing: {
    1: 0.2,
    2: 0,
    3: 0,
    4: -0.2,
    5: -0.3,
    6: -0.5,
    7: -0.5,
    8: -1,
  },
  face: {
    400: { normal: 'DMSans_400Regular' },
    500: { normal: 'DMSans_500Medium' },
    600: { normal: 'DMSans_600SemiBold' },
    700: { normal: 'DMSans_700Bold' },
  },
})

export const bodyFont = createFont({
  ...(defaultConfig.fonts.body as any),
  family: dmSansFamily,
  size: {
    ...(defaultConfig.fonts.body as any).size,
    1: 12,
    2: 14,
    3: 16,
    4: 18,
    5: 22,
    6: 28,
    // NOTE: do not define `true` token key (Tamagui reserves it)
  },
  lineHeight: {
    ...(defaultConfig.fonts.body as any).lineHeight,
    1: 16,
    2: 20,
    3: 24,
    4: 26,
    5: 30,
    6: 36,
    // NOTE: do not define `true` token key (Tamagui reserves it)
  },
  weight: {
    4: '400',
    5: '500',
    6: '600',
    7: '700',
  },
  face: {
    400: { normal: 'DMSans_400Regular' },
    500: { normal: 'DMSans_500Medium' },
    600: { normal: 'DMSans_600SemiBold' },
    700: { normal: 'DMSans_700Bold' },
  },
})

export const monoFont = createFont({
  family: jetBrainsMonoFamily,
  size: {
    1: 12,
    2: 14,
    3: 16,
    4: 18,
    // NOTE: do not define `true` token key (Tamagui reserves it)
  },
  lineHeight: {
    1: 16,
    2: 20,
    3: 24,
    4: 26,
    // NOTE: do not define `true` token key (Tamagui reserves it)
  },
  weight: {
    5: '500',
    6: '600',
    7: '700',
  },
  letterSpacing: {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  },
  face: {
    500: { normal: 'JetBrainsMono_500Medium' },
    600: { normal: 'JetBrainsMono_600SemiBold' },
    700: { normal: 'JetBrainsMono_700Bold' },
  },
})

export const fonts = {
  ...defaultConfig.fonts,
  heading: headingFont,
  body: bodyFont,
  mono: monoFont,
  // Aliases used by screen classes (design roles map to DM Sans family).
  headline: headingFont,
  title: headingFont,
  label: bodyFont,
}
