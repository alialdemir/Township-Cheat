'use client'

import { forwardRef } from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { TextArea, YStack, Text } from 'tamagui'
import { LeText } from '../LeText'
import { CONTROL_COLOR, PLACEHOLDER_COLOR } from './formControlTokens'

type Props = {
  name: string
  placeholder?: string
  helperText?: string
  label?: string
  rules?: any
  /** How many rows the field shows before it scrolls. Drives the resting height. */
  numberOfLines?: number
  [key: string]: any
}

/**
 * The multi line sibling of {@link LeTextInput}: same label, border and error treatment, but a
 * `TextArea` so longer answers (a message, a description) get room to breathe. It leaves out the
 * number/format/password behaviour, which only makes sense for a single line input.
 */
export const LeTextAreaInput = forwardRef<any, Props>(
  ({ name, helperText, rules, label, numberOfLines = 4, ...other }, ref) => {
    const {
      control,
      formState: { errors },
    } = useFormContext()
    const fieldError = errors[name]?.message

    return (
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <YStack width="100%">
            <LeText label={label} />

            <YStack
              width="100%"
              borderWidth={1}
              rounded={8}
              borderColor={fieldError ? '$red8' : '$borderColor'}
              overflow="hidden"
            >
              <TextArea
                {...other}
                {...field}
                ref={ref ?? field.ref}
                value={field.value ?? ''}
                numberOfLines={numberOfLines}
                minHeight={numberOfLines * 24}
                flex={1}
                bg="transparent"
                color={CONTROL_COLOR}
                placeholderTextColor={PLACEHOLDER_COLOR}
                onChangeText={(text: string) => field.onChange(text)}
                // On web the spread `field.onChange` also fires with the raw event, which would
                // write back an event object; route both platforms through the text value
                onChange={(event: any) =>
                  field.onChange(event?.nativeEvent?.text ?? event?.target?.value ?? '')
                }
                hoverStyle={{ cursor: 'revert' }}
                borderWidth={0}
                py={10}
                px={12}
                rounded={0}
              />
            </YStack>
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
