'use client'

import type { ReactNode, Ref } from 'react'
import { View } from '@tamagui/tailwind'
import { XStack, YStack, type BoxProps } from './layout'
import { T } from './typography'

export const Card = ({ className = '', ...props }: BoxProps) => (
  <YStack
    className={`bg-surface border border-outline-variant rounded-card p-6 ${className}`}
    {...props}
  />
)

export type SectionProps = {
  className?: string
  gap?: string
  sectionRef?: Ref<any>
  children: ReactNode
}

export const Section = ({ className = '', gap = 'gap-6', sectionRef, children }: SectionProps) => (
  <View
    ref={sectionRef}
    className={`w-full border-b border-outline-variant px-page-margin py-gutter-xl ${className}`}
  >
    <YStack className={`w-full max-w-[1232px] mx-auto ${gap}`}>{children}</YStack>
  </View>
)

export type HeadingProps = {
  eyebrow?: string
  title: string
  subtitle: string
  small?: boolean
}

export const Heading = ({ eyebrow, title, subtitle, small }: HeadingProps) => (
  <YStack className={`items-center ${eyebrow ? 'gap-2' : 'gap-1'}`}>
    {eyebrow && (
      <T
        v="label-sm"
        className="text-primary tracking-[0.6px]"
      >
        {eyebrow}
      </T>
    )}
    {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text renders as a div; role provides heading semantics */}
    <T
      role="heading"
      v={small ? 'headline-md' : 'headline-lg'}
      className="text-center"
    >
      {title}
    </T>
    <T className="text-center text-on-surface-variant">{subtitle}</T>
  </YStack>
)

export const NumberBadge = ({ n, size = 36 }: { n: number; size?: number }) => (
  <XStack
    className="items-center justify-center rounded-full bg-primary"
    style={{ width: size, height: size }}
  >
    <T
      v="label-md"
      className="font-mono tabular-nums text-on-primary"
    >
      {n}
    </T>
  </XStack>
)
