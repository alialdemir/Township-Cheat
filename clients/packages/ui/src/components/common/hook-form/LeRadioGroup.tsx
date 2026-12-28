'use client'

import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { YStack, XStack, RadioGroup, Label, Text } from 'tamagui'
import type { SizeTokens } from 'tamagui'

interface LeRadioOption {
  label: string
  value: string
  size?: SizeTokens
}

interface LeRadioGroupProps {
  name: string
  options: LeRadioOption[]
  label?: string
  row?: boolean
  spacing?: number
  helperText?: React.ReactNode
}

export const LeRadioGroup = ({
  name,
  options,
  label,
  row = false,
  spacing = 8,
  helperText,
}: LeRadioGroupProps) => {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <YStack
          gap="$2"
          width="100%"
        >
          {label && (
            <Text
              fontSize={12}
              fontWeight="500"
            >
              {label}
            </Text>
          )}

          <RadioGroup
            value={field.value ?? ''}
            onValueChange={(val) => field.onChange(val)}
            flexDirection={row ? 'row' : 'column'}
            gap={spacing}
          >
            <YStack
              width="100%"
              gap={spacing}
            >
              {options.map((option) => {
                const id = `radiogroup-${name}-${option.value}`
                return (
                  <XStack
                    key={option.value}
                    items="center"
                    gap="$3"
                  >
                    <RadioGroup.Item
                      value={option.value}
                      id={id}
                      size={option.size ?? '$4'}
                    >
                      <RadioGroup.Indicator />
                    </RadioGroup.Item>

                    <Label
                      htmlFor={id}
                      size={option.size ?? '$4'}
                    >
                      {option.label}
                    </Label>
                  </XStack>
                )
              })}
            </YStack>
          </RadioGroup>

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

// Optional wrapper with border and placeholder like RHFRadioGroupInput
interface LeRadioGroupInputProps extends LeRadioGroupProps {
  placeholder?: string
  borderColor?: string
}

export const LeRadioGroupInput = ({
  name,
  label,
  placeholder,
  borderColor = '$border',
  ...props
}: LeRadioGroupInputProps) => {
  const { control } = useFormContext()

  return (
    <YStack
      borderWidth={1}
      borderColor={borderColor as any}
      borderRadius="$2"
      padding="$2"
      maxHeight={55}
    >
      {placeholder && (
        <Text
          fontSize={12}
          color="$gray8"
          marginBottom="$-2"
          marginLeft="$1"
        >
          {placeholder}
        </Text>
      )}

      <Controller
        name={name}
        control={control}
        render={() => (
          <LeRadioGroup
            name={name}
            label={label}
            {...props}
          />
        )}
      />
    </YStack>
  )
}
