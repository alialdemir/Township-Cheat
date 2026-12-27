'use client'

import type { ReactNode } from 'react'
import { useTheme } from 'tamagui'
import { Icon, type IconColor } from './icon'
import { Pressable } from './layout'
import { T, type TypographyVariant } from './typography'

export type ButtonVariant = 'primary' | 'secondary' | 'outline'
export type ButtonSize = 'sm' | 'lg' | 'block'

export const BUTTON_VARIANTS: Record<ButtonVariant, { box: string; color: IconColor }> = {
  primary: { box: 'bg-primary border-primary hover:bg-primary-container', color: 'on-primary' },
  secondary: {
    box: 'bg-secondary-container border-outline-variant hover:opacity-90',
    color: 'on-surface',
  },
  outline: {
    box: 'bg-surface-container-low border-outline-variant hover:bg-surface-container',
    color: 'on-surface',
  },
}

const SIZES: Record<ButtonSize, { box: string; type: TypographyVariant }> = {
  sm: { box: 'rounded-full px-5 py-[9px]', type: 'label-md' },
  lg: { box: 'rounded-full px-6 py-[11px]', type: 'label-lg' },
  block: { box: 'rounded-card px-5 py-[15px]', type: 'label-md' },
}

export type ButtonProps = {
  icon?: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  selected?: boolean
  onPress: () => void
}

export const Button = ({
  icon,
  children,
  variant = 'primary',
  size = 'lg',
  className = '',
  selected,
  onPress,
}: ButtonProps) => {
  const { box, color } = BUTTON_VARIANTS[variant]
  const theme = useTheme()
  const ring = selected
    ? {
        outlineStyle: 'solid' as const,
        outlineWidth: 2,
        outlineOffset: 2,
        outlineColor: theme.primary?.val,
      }
    : undefined

  return (
    <Pressable
      onPress={onPress}
      aria-pressed={selected}
      style={{ cursor: 'pointer', ...ring }}
      className={`flex-row items-center justify-center gap-gutter-sm border ${box} ${SIZES[size].box} ${className}`}
    >
      {icon && (
        <Icon
          name={icon}
          color={color}
        />
      )}
      <T
        v={SIZES[size].type}
        tone={color}
      >
        {children}
      </T>
    </Pressable>
  )
}
