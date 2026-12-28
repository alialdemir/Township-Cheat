// packages/ui/src/components/common/LeCard.tsx
import { memo, type ReactNode } from 'react'
import { YStack, XStack, Text } from 'tamagui'
import { Core } from '@my/ui'

interface LeCardProps {
  title?: string
  description?: string
  tag?: string
  width?: any
  icon?: string
  selected?: boolean
  onSelect?: () => void
  rightIcon?: ReactNode
  children?: ReactNode
  /** Override bottom margin (default $4). Pass 0 to remove. */
  mb?: number | string
  /** Override horizontal padding (default $3). */
  px?: number | string
  /** Override vertical padding (default $3). */
  py?: number | string
}

export const LeCard = memo(
  ({
    title,
    description,
    width = '100%',
    tag,
    icon,
    selected,
    onSelect,
    rightIcon,
    children,
    mb = '$4',
    px = '$3',
    py = '$3',
  }: LeCardProps) => (
    <YStack
      bg={selected ? '$accent2' : '$color2'}
      rounded="$5"
      borderWidth={selected ? 2 : 1}
      borderColor={selected ? '$accent8' : '$color4'}
      mb={mb}
      px={px}
      py={py}
      overflow="hidden"
      onPress={onSelect}
      cursor={onSelect ? 'pointer' : 'default'}
      pressStyle={onSelect ? { opacity: 0.85 } : undefined}
      gap="$2"
      width={width || undefined}
      minW={0}
      maxW="100%"
    >
      {(title || description) && (
        <XStack
          items="center"
          gap="$3"
          mb="$3"
          justify="space-between"
        >
          {icon && (
            <XStack
              width={44}
              height={44}
              rounded="$4"
              bg="$accent3"
              items="center"
              justify="center"
              //   bg="transparent"
              self="flex-start"
            >
              <Core.Icon
                name={icon}
                size={22}
                color="$accent8"
              />
            </XStack>
          )}
          <YStack flex={1}>
            <Text
              fontSize={17}
              fontWeight="800"
              color="$color12"
            >
              {title}
            </Text>
            <Text
              fontSize={13}
              color="$color7"
              lineHeight={20}
            >
              {description}
            </Text>
          </YStack>

          {/* Sağ tarafta custom rightIcon veya default selection indicator */}
          {rightIcon && (
            <XStack
              width={32}
              height={32}
              rounded="$10"
              borderWidth={6}
              borderColor={selected ? '$accent8' : '$color5'}
              bg={selected ? '$accent8' : 'transparent'}
              self="flex-start"
            />
          )}
        </XStack>
      )}

      {children && (
        <YStack
          width="100%"
          minW={0}
          self="stretch"
          rounded="$4"
          overflow="hidden"
        >
          {children}
        </YStack>
      )}

      {/* Tag alanı */}
      {tag && (
        <Text
          fontSize={10}
          fontWeight="700"
          color="$color6"
          textTransform="uppercase"
          letterSpacing={0.8}
        >
          {tag}
        </Text>
      )}
    </YStack>
  )
)
