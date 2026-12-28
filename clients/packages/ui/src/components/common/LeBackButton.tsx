import { Platform } from 'react-native'
import { useRouter } from 'solito/navigation'
import { XStack } from 'tamagui'
import { Core } from '@my/ui'

export const LeBackButton = () => {
  const router = useRouter()

  if (Platform.OS === 'web') {
    return (
      <XStack
        width={62}
        height={52}
      />
    )
  }

  return (
    <XStack
      onPress={() => router.back()}
      width={62}
      height={52}
      pl="$4"
      z={1000}
    >
      <XStack
        width={38}
        height={38}
        borderRadius="$10"
        backgroundColor="rgba(0,0,0,0.35)"
        alignItems="center"
        justifyContent="center"
        cursor="pointer"
      >
        <Core.Icon
          name="chevron-left"
          size={20}
          color="$color12"
        />
      </XStack>
    </XStack>
  )
}
