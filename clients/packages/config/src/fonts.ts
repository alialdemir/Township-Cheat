import { createFont } from '@tamagui/web'

const scale = {
  'display-lg': [44, 48, -1],
  'display-lg-mobile': [30, 34, -0.5],
  'headline-lg': [28, 34, -0.5],
  'headline-md': [22, 28, -0.3],
  'title-lg': [18, 24, -0.2],
  'title-md': [16, 22, 0],
  'body-lg': [16, 24, 0],
  'body-md': [14, 20, 0],
  'label-lg': [14, 20, 0],
  'label-md': [12, 16, 0.2],
  'label-sm': [12, 14, 0.3],
  'mono-md': [14, 20, 0],
  1: [12, 16, 0.2],
  2: [14, 20, 0],
  3: [16, 22, 0],
  4: [18, 24, -0.2],
  5: [22, 28, -0.3],
  6: [28, 34, -0.5],
  7: [30, 34, -0.5],
  8: [44, 48, -1],
  true: [14, 20, 0],
} as const

const pick = (i: 0 | 1 | 2) =>
  Object.fromEntries(Object.entries(scale).map(([key, value]) => [key, value[i]])) as any

const dmSans = {
  family: 'var(--font-dm-sans, "DM Sans"), "DM Sans", sans-serif',
  size: pick(0),
  lineHeight: pick(1),
  letterSpacing: pick(2),
  face: {
    400: { normal: 'DMSans_400Regular' },
    600: { normal: 'DMSans_600SemiBold' },
    700: { normal: 'DMSans_700Bold' },
  },
}

export const bodyFont = createFont({
  ...dmSans,
  weight: { true: '400', 4: '400', 6: '600', 7: '700' },
})
export const headingFont = createFont({ ...dmSans, weight: { true: '700' } })

export const monoFont = createFont({
  family: 'var(--font-jetbrains-mono, "JetBrains Mono"), "JetBrains Mono", monospace',
  size: pick(0),
  lineHeight: pick(1),
  letterSpacing: pick(2),
  weight: { true: '600', 6: '600' },
  face: { 600: { normal: 'JetBrainsMono_600SemiBold' } },
})
