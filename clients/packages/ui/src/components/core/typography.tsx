'use client'

import type { ComponentProps, ReactNode } from 'react'
import { Text } from '@tamagui/tailwind'

export const TONE_CLASS = {
  'on-surface': 'text-on-surface',
  'on-surface-variant': 'text-on-surface-variant',
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  info: 'text-info',
  'on-primary': 'text-on-primary',
  'on-secondary': 'text-on-secondary',
  'on-tertiary': 'text-on-tertiary',
  'secondary-container': 'text-secondary-container',
  'inverse-on-surface': 'text-inverse-on-surface',
} as const

export type Tone = keyof typeof TONE_CLASS

export const TYPE = {
  'display-lg':
    'font-heading text-display-lg-mobile md:text-display-lg md:leading-[55px] font-bold tracking-[-0.5px] md:tracking-[-1px]',
  'headline-lg': 'font-heading text-headline-lg font-bold tracking-[-0.5px]',
  'headline-md': 'font-heading text-headline-md font-bold tracking-[-0.3px]',
  'title-lg': 'font-heading text-title-lg font-bold tracking-[-0.2px]',
  'title-md': 'font-body text-title-md font-semibold',
  'body-lg': 'font-body text-body-lg',
  'body-md': 'font-body text-body-md',
  'label-lg': 'font-body text-label-lg font-semibold',
  'label-md': 'font-body text-label-md font-semibold tracking-[0.2px]',
  'label-sm': 'font-body text-label-sm font-semibold tracking-[0.3px]',
  mono: 'font-mono text-label-sm font-semibold tracking-[0.3px]',
} as const

export type TypographyVariant = keyof typeof TYPE

type TProps = ComponentProps<typeof Text> & {
  v?: TypographyVariant
  tone?: Tone
}

export const T = ({ v = 'body-md', tone = 'on-surface', className = '', ...props }: TProps) => (
  <Text
    className={`${TONE_CLASS[tone]} ${TYPE[v]} ${className}`}
    {...props}
  />
)

export const B = ({ children }: { children: ReactNode }) => (
  <Text className="font-body text-body-md font-bold text-on-surface-variant">{children}</Text>
)
