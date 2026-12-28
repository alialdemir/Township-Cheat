'use client'

import { Controller, useFormContext } from 'react-hook-form'
import { YStack, XStack, Text, Switch } from 'tamagui'
import { LeSwitch } from './LeSwitch' // önceki LeSwitch component’in

interface LeSwitchInputProps {
  name: string
  label?: string
  placeholder?: string
  borderColor?: string
  [key: string]: any
}

export const LeSwitchInput = ({
  name,
  label = '',
  placeholder = '',
  borderColor = '$border',
  ...props
}: LeSwitchInputProps) => {
  const { control } = useFormContext()

  return (
    <YStack
      borderWidth={1}
      borderColor={borderColor as any}
      borderRadius="$2"
      padding="$2"
      maxHeight={55}
      width="100%"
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
          <LeSwitch
            name={name}
            label={label}
            {...props}
          />
        )}
      />
    </YStack>
  )
}
