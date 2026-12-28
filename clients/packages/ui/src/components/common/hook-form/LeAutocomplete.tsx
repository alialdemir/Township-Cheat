'use client'

import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { Select, YStack, Text } from 'tamagui'

type LeAutocompleteProps<T> = {
  name: string
  label?: string
  helperText?: React.ReactNode
  options: T[]
  getOptionLabel?: (option: T) => string
  multiple?: boolean
}

export const LeAutocomplete = <T,>({
  name,
  label,
  helperText,
  options,
  getOptionLabel = (option) => option as unknown as string,
  multiple = false,
}: LeAutocompleteProps<T>) => {
  const { control, setValue } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <YStack
          width="100%"
          gap="$1"
        >
          {label && <Text fontSize={12}>{label}</Text>}

          {multiple ? (
            // Multiple select
            <Select
              value={field.value ?? []}
              onValueChange={(val) => setValue(name, val, { shouldValidate: true })}
            >
              {options.map((option, index) => (
                <Select.Item
                  key={index}
                  value={getOptionLabel(option)}
                >
                  <Text>{getOptionLabel(option)}</Text>
                </Select.Item>
              ))}
            </Select>
          ) : (
            // Single select
            <Select
              value={field.value ?? ''}
              onValueChange={(val) => setValue(name, val, { shouldValidate: true })}
            >
              {options.map((option, index) => (
                <Select.Item
                  key={index}
                  value={getOptionLabel(option)}
                >
                  <Text>{getOptionLabel(option)}</Text>
                </Select.Item>
              ))}
            </Select>
          )}

          {error ? (
            <Text
              color="$red10"
              fontSize={12}
            >
              {error.message}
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
