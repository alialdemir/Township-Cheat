'use client'

import { ScrollView, Text, XStack } from 'tamagui'

export interface LeTabItem<TValue extends string = string> {
  value: TValue
  label: string
  disabled?: boolean
}

interface LeTabsProps<TValue extends string = string> {
  items: LeTabItem<TValue>[]
  value: TValue
  onChange: (value: TValue) => void
}

/** Pill shaped tab bar, the same treatment the genre browser uses for its view switcher. */
export const LeTabs = <TValue extends string = string>({
  items,
  value,
  onChange,
}: LeTabsProps<TValue>) => (
  <XStack gap="$2">
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 8, gap: '$2' }}
    >
      {items.map((item) => {
        const isActive = item.value === value

        return (
          <XStack
            key={item.value}
            px="$3"
            py="$2"
            rounded="$4"
            bg={isActive ? '$accent8' : '$color2'}
            borderWidth={1}
            borderColor={isActive ? '$accent7' : '$borderColor'}
            opacity={item.disabled ? 0.5 : 1}
            cursor={item.disabled ? 'default' : 'pointer'}
            hoverStyle={item.disabled ? undefined : { backgroundColor: '$accent8' }}
            onPress={() => !item.disabled && onChange(item.value)}
          >
            <Text
              color={isActive ? '$color2' : '$color12'}
              fontWeight="700"
              hoverStyle={item.disabled ? undefined : { color: '$color2' }}
            >
              {item.label}
            </Text>
          </XStack>
        )
      })}
    </ScrollView>
  </XStack>
)
