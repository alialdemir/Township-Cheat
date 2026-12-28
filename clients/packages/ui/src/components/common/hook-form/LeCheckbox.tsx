'use client'

import type React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { Checkbox, YStack, XStack, Text } from 'tamagui'

interface LeCheckboxProps {
  name: string
  label?: string
  helperText?: React.ReactNode
  [key: string]: any
}

export const LeCheckbox = ({ name, label, helperText, ...other }: LeCheckboxProps) => {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <YStack gap="$1">
          <XStack
            alignItems="center"
            gap="$2"
          >
            <Checkbox
              {...other}
              checked={!!field.value}
              onBlur={field.onBlur}
              onCheckedChange={(checked) => field.onChange(checked === true)}
            >
              <Checkbox.Indicator />
            </Checkbox>
            {label && (
              <Text
                onPress={() => field.onChange(!field.value)}
                cursor="pointer"
              >
                {label}
              </Text>
            )}
          </XStack>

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

interface LeMultiCheckboxOption {
  label: string
  value: any
}

interface LeMultiCheckboxProps {
  name: string
  options: LeMultiCheckboxOption[]
  label?: string
  row?: boolean
  spacing?: number
  helperText?: React.ReactNode
  [key: string]: any
}

export const LeMultiCheckbox = ({
  name,
  options,
  label,
  row = false,
  spacing = 8,
  helperText,
  ...other
}: LeMultiCheckboxProps) => {
  const { control } = useFormContext()

  const getSelected = (selectedItems: any[], item: any) =>
    selectedItems.includes(item)
      ? selectedItems.filter((v) => v !== item)
      : [...selectedItems, item]

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <YStack gap="$2">
          {label && (
            <Text
              fontSize={12}
              fontWeight="500"
            >
              {label}
            </Text>
          )}

          <XStack
            flexDirection={row ? 'row' : 'column'}
            flexWrap="wrap"
            gap={spacing}
          >
            {options.map((option) => (
              <XStack
                key={option.value}
                alignItems="center"
                gap="$2"
              >
                <Checkbox
                  {...other}
                  checked={field.value.includes(option.value)}
                  onCheckedChange={() => field.onChange(getSelected(field.value, option.value))}
                >
                  <Checkbox.Indicator />
                </Checkbox>
                <Text
                  onPress={() => field.onChange(getSelected(field.value, option.value))}
                  cursor="pointer"
                >
                  {option.label}
                </Text>
              </XStack>
            ))}
          </XStack>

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
