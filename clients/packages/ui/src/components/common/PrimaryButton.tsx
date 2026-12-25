'use client'

import { BrandButton } from './BrandButton'

export const PrimaryButton = ({
  children,
  onPress,
  disabled,
}: {
  children: React.ReactNode
  onPress?: () => void
  disabled?: boolean
}) => {
  return (
    <BrandButton
      label={typeof children === 'string' ? children : ''}
      size="$5"
      opacity={disabled ? 0.5 : 1}
      disabled={disabled}
      onPress={onPress}
      {...(typeof children !== 'string' ? { children } : {})}
    />
  )
}
