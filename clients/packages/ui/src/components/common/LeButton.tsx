import React, { memo, useRef, useCallback } from 'react'
import { Button, Text, Spinner, XStack } from 'tamagui'
import { Core } from '@my/ui'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'success' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

export interface LeButtonProps {
  text?: string
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: React.ReactNode | string
  rightIcon?: React.ReactNode | string
  loading?: boolean
  circular?: boolean
  disabled?: boolean
  onPress?: () => void | Promise<void>
  accessibilityLabel?: string
  testID?: string
  nativeID?: string
}

const variantStyles = {
  primary: {
    backgroundColor: '$accent8',
    hoverBackgroundColor: '$accent7',
    color: '$color2',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  secondary: {
    backgroundColor: '$color12',
    hoverBackgroundColor: '$color11',
    color: '$color2',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  // Theme-aware subtle action.
  ghost: {
    backgroundColor: '$color3',
    hoverBackgroundColor: '$color4',
    color: '$color12',
    borderWidth: 1,
    borderColor: '$color6',
  },
  success: {
    backgroundColor: 'rgb(30, 215, 96)',
    hoverBackgroundColor: 'rgb(50, 235, 120)',
    color: '$color2',
    borderWidth: 0,
    borderColor: 'transparent',
  },
  danger: {
    backgroundColor: '$red9',
    hoverBackgroundColor: '$red10',
    color: '$color2',
    borderWidth: 0,
    borderColor: 'transparent',
  },
} as const

const shadowStyles = {
  primary: {
    shadowColor: '$accent9',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  secondary: {
    shadowColor: '$color12',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  ghost: {
    shadowColor: '$color1',
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  success: {
    shadowColor: 'rgb(20, 180, 80)',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  danger: {
    shadowColor: '$red9',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
} as const

const sizeStyles = {
  sm: {
    height: 40,
    fontSize: 13,
    px: '$3',
  },
  md: {
    height: 52,
    fontSize: 15,
    px: '$4',
  },
  lg: {
    height: 58,
    fontSize: 17,
    px: '$5',
  },
} as const

export const LeButton = memo(
  ({
    text,
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    loading = false,
    circular = false,
    disabled,
    onPress,
    accessibilityLabel,
    testID,
    nativeID,
  }: LeButtonProps) => {
    const variantStyle = variantStyles[variant]
    const shadowStyle = shadowStyles[variant]
    const sizeStyle = sizeStyles[size]
    const processingRef = useRef(false)

    const isBusy = loading || disabled || processingRef.current

    const handlePress = useCallback(() => {
      if (!onPress || processingRef.current) return
      processingRef.current = true
      const result = onPress()
      if (result instanceof Promise) {
        result.finally(() => {
          processingRef.current = false
        })
      } else {
        processingRef.current = false
      }
    }, [onPress])

    return (
      <Button
        circular={circular}
        height={circular ? undefined : 'auto'}
        width={circular ? undefined : '100%'}
        minHeight={sizeStyle.height}
        px={circular ? undefined : (sizeStyle.px as any)}
        py={circular ? undefined : '$3'}
        borderRadius={circular ? undefined : '$4'}
        borderWidth={variantStyle.borderWidth}
        borderColor={variantStyle.borderColor as any}
        backgroundColor={variantStyle.backgroundColor as any}
        alignSelf={circular ? 'center' : 'stretch'}
        {...(shadowStyle as any)}
        pressStyle={{
          opacity: 0.85,
          backgroundColor: variantStyle.backgroundColor as any,
          shadowOpacity: 0.15,
        }}
        hoverStyle={{
          backgroundColor: variantStyle.hoverBackgroundColor as any,
          shadowOpacity: 0.45,
        }}
        disabled={isBusy}
        opacity={isBusy ? 0.65 : 1}
        cursor={isBusy ? 'not-allowed' : 'pointer'}
        onPress={handlePress}
        accessibilityLabel={accessibilityLabel ?? text}
        testID={testID}
        nativeID={nativeID}
      >
        <XStack gap="$2" justifyContent="center" alignItems="center" width="100%" flexWrap="wrap">
          {(loading || processingRef.current) && <Spinner size="small" color={variantStyle.color as any} />}

          {!loading && !processingRef.current && leftIcon ? (
            typeof leftIcon === 'string' ? (
              <Core.Icon name={leftIcon} size={18} color={variantStyle.color as any} />
            ) : (
              leftIcon
            )
          ) : null}

          {text ? (
            <Text
              fontSize={sizeStyle.fontSize}
              fontWeight="800"
              color={variantStyle.color as any}
              letterSpacing={0.3}
              textAlign="center"
              flexShrink={1}
            >
              {text}
            </Text>
          ) : null}

          {!loading && !processingRef.current && rightIcon ? (
            typeof rightIcon === 'string' ? (
              <Core.Icon name={rightIcon} size={18} color={variantStyle.color as any} />
            ) : (
              rightIcon
            )
          ) : null}
        </XStack>
      </Button>
    )
  }
)
