import { YStack } from 'tamagui'

export const PageContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <YStack width="100%" maxWidth={1120} alignSelf="center" paddingHorizontal="$2">
      {children}
    </YStack>
  )
}
