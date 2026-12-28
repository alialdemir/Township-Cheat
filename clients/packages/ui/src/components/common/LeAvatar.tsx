import { Image } from 'react-native'
import { XStack, Text } from 'tamagui'
import { LeLink } from './LeLink'

export type AvatarSize = 'xsmall' | 'small' | 'medium' | 'large'

interface LeAvatarProps {
  uri?: string | null
  name?: string | null
  size?: AvatarSize
  href?: string
  /** Number of initials shown when there is no image. Defaults to 1. */
  initialsCount?: number
}

const SIZE_MAP: Record<AvatarSize, number> = {
  xsmall: 32,
  small: 48,
  medium: 72,
  large: 124,
}

const initialsOf = (name?: string | null, count = 1) =>
  (name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, count)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || '?'

export const LeAvatar = ({ uri, name, size = 'small', href, initialsCount = 1 }: LeAvatarProps) => {
  const dimension = SIZE_MAP[size]
  const hasImage = !!uri && uri.trim().length > 0
  const initials = initialsOf(name, initialsCount)

  const avatar = (
    <XStack
      width={dimension}
      height={dimension}
      borderRadius={dimension / 2}
      borderWidth={3}
      borderColor="$primary"
      backgroundColor={hasImage ? 'transparent' : '$color5'}
      overflow="hidden"
      alignItems="center"
      justifyContent="center"
    >
      {hasImage ? (
        <Image
          source={{
            uri: uri!,
            cache: 'force-cache',
          }}
          style={{
            width: dimension,
            height: dimension,
            borderRadius: dimension / 2,
            marginLeft: -4,
          }}
          resizeMode="stretch"
        />
      ) : (
        <Text
          fontSize={dimension / (initials.length > 1 ? 3 : 2.5)}
          fontWeight="800"
          color="$color11"
        >
          {initials}
        </Text>
      )}
    </XStack>
  )

  if (!href) return avatar

  return <LeLink href={href}>{avatar}</LeLink>
}
