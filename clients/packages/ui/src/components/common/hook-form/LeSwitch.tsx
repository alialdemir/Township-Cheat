'use client'

import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { YStack, XStack, Text, Switch } from 'tamagui'

interface LeSwitchProps {
  /** Omit to use the switch as a plain controlled input, outside of a form. */
  name?: string
  label?: string
  helperText?: React.ReactNode
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  [key: string]: any
}

const SwitchRow = ({
  label,
  checked,
  onCheckedChange,
  ...other
}: {
  label?: string
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  [key: string]: any
}) => (
  <XStack
    items="center"
    gap="$2"
  >
    <Switch
      checked={!!checked}
      onCheckedChange={onCheckedChange}
      {...other}
    >
      <Switch.Thumb />
    </Switch>
    {!!label && <Text>{label}</Text>}
  </XStack>
)

export const LeSwitch = ({
  name,
  label,
  helperText,
  checked,
  onCheckedChange,
  ...other
}: LeSwitchProps) => {
  const form = useFormContext()

  // Rendered outside a form provider (e.g. a settings toggle), so it is fully controlled.
  if (!name || !form) {
    return (
      <YStack gap="$1">
        <SwitchRow
          label={label}
          checked={checked}
          onCheckedChange={onCheckedChange}
          {...other}
        />

        {!!helperText && (
          <Text
            fontSize={12}
            color="$gray10"
          >
            {helperText}
          </Text>
        )}
      </YStack>
    )
  }

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState: { error } }) => (
        <YStack gap="$1">
          <SwitchRow
            label={label}
            checked={field.value}
            onCheckedChange={field.onChange}
            onBlur={field.onBlur}
            {...other}
          />

          {(!!error || helperText) && (
            <Text
              fontSize={12}
              color={error ? '$red10' : '$gray10'}
            >
              {error ? error.message : helperText}
            </Text>
          )}
        </YStack>
      )}
    />
  )
}
