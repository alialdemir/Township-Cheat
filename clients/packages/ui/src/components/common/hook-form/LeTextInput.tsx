'use client'

import { forwardRef, useState } from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { Input, YStack, XStack, Text } from 'tamagui'
import { LeText } from '../LeText'
import { Core } from '@my/ui'
import { CONTROL_COLOR, PLACEHOLDER_COLOR } from './formControlTokens'

type Props = {
  name: string
  placeholder?: string
  helperText?: string
  secureTextEntry?: boolean
  label?: string
  leftIcon?: string
  rules?: any
  onSubmitEditing?: () => void
  returnKeyType?: 'go' | 'next' | 'done' | 'search' | 'send'
  autoComplete?: string
  /**
   * Digits only: non numeric characters are dropped as they are typed, so the field can never
   * hold a value the form has to reject afterwards. Also asks mobile for the numeric keypad.
   */
  isNumber?: boolean
  /**
   * Reformats the text on every change (e.g. group a card number, insert the MM/YY slash). Runs
   * after the `isNumber` digit filter, so the stored value is exactly what the field displays.
   */
  format?: (value: string) => string
  /** Accessible label for the password visibility toggle. */
  showPasswordAriaLabel?: string
  hidePasswordAriaLabel?: string
  [key: string]: any
}

/** Keeps digits only. Applied on change, so a paste is cleaned up the same way typing is. */
const toDigits = (value: string) => value.replace(/[^0-9]/g, '')

export const LeTextInput = forwardRef<any, Props>(
  (
    {
      name,
      helperText,
      rules,
      secureTextEntry,
      label,
      leftIcon,
      onSubmitEditing,
      returnKeyType,
      autoComplete,
      isNumber,
      format,
      showPasswordAriaLabel,
      hidePasswordAriaLabel,
      ...other
    },
    ref
  ) => {
    // Digit filter first, then the display formatter, so a paste is normalised the same as typing
    const transform = (text: string) => {
      const cleaned = isNumber ? toDigits(text) : text
      return format ? format(cleaned) : cleaned
    }
    const {
      control,
      formState: { errors },
    } = useFormContext()
    const [showPassword, setShowPassword] = useState(false)
    const fieldError = errors[name]?.message

    return (
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <YStack width="100%">
            <LeText label={label} />

            <XStack
              width="100%"
              borderWidth={1}
              rounded={8}
              borderColor={fieldError ? '$red8' : '$borderColor'}
              items="center"
              overflow="hidden"
            >
              {leftIcon ? (
                <XStack
                  pl={12}
                  items="center"
                  justify="center"
                >
                  <Core.Icon
                    name={leftIcon}
                    size={18}
                    color="$accent8"
                  />
                </XStack>
              ) : null}
              <Input
                {...other}
                {...field}
                ref={ref ?? field.ref}
                value={field.value ?? ''}
                autoComplete={autoComplete}
                flex={1}
                bg="transparent"
                color={CONTROL_COLOR}
                placeholderTextColor={PLACEHOLDER_COLOR}
                onChangeText={(text: string) => field.onChange(transform(text))}
                hoverStyle={{ cursor: 'revert' }}
                // On web the spread `field.onChange` also fires with the raw event and would
                // write back the unfiltered text, so the filtered/formatted path overrides it too
                {...(isNumber || format
                  ? {
                    onChange: (event: any) =>
                      field.onChange(
                        transform(event?.nativeEvent?.text ?? event?.target?.value ?? '')
                      ),
                    ...(isNumber
                      ? { keyboardType: 'number-pad' as const, inputMode: 'numeric' as const }
                      : {}),
                  }
                  : {})}
                onSubmitEditing={onSubmitEditing}
                returnKeyType={returnKeyType}
                borderWidth={0}
                py={10}
                px={12}
                rounded={0}
                blurOnSubmit={false}
                secureTextEntry={secureTextEntry && !showPassword}
                type={secureTextEntry ? (showPassword ? 'text' : 'password') : undefined}
              />
              {secureTextEntry && (
                <XStack
                  px={10}
                  onPress={() => setShowPassword((prev) => !prev)}
                  cursor="pointer"
                  items="center"
                  justify="center"
                  role="button"
                  tabIndex={0}
                  aria-label={showPassword ? hidePasswordAriaLabel : showPasswordAriaLabel}
                >
                  {showPassword ? (
                    <Core.Icon
                      name="eye-off"
                      size={18}
                      color="$gray9"
                    />
                  ) : (
                    <Core.Icon
                      name="eye"
                      size={18}
                      color="$gray9"
                    />
                  )}
                </XStack>
              )}
            </XStack>
            {fieldError ? (
              <Text
                color="$red10"
                fontSize={12}
              >
                {fieldError}
              </Text>
            ) : (
              helperText && (
                <Text
                  color="$gray10"
                  fontSize={12}
                >
                  {helperText}
                </Text>
              )
            )}
          </YStack>
        )}
      />
    )
  }
)
