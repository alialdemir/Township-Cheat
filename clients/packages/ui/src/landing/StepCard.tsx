import { Text, Card, XStack, H3, Paragraph, YStack } from 'tamagui'

export const StepCard = ({
  number,
  title,
  description,
  image,
  caption,
}: {
  number: number
  title: string
  description: string
  image?: string
  caption?: string
}) => {
  return (
    <Card
      flex={1}
      minWidth={260}
      borderColor={'$color5'}
      backgroundColor={'$background'}
      padding="$4"
      gap="$3"
      borderRadius="$5"
    >
      <XStack alignItems="center" gap="$3">
        <Text
          backgroundColor={'$green9'}
          color={'$color12'}
          borderRadius="$10"
          paddingHorizontal="$3"
          paddingVertical="$2"
          fontWeight="900"
        >
          {number}
        </Text>
        <H3 color={'$color12'} flex={1}>
          {title}
        </H3>
      </XStack>

      <Paragraph color={'$color10'} lineHeight={24}>
        {description}
      </Paragraph>

      {image ? (
        <YStack gap="$2">
          <Card backgroundColor={'$color2'} borderColor={'$color5'} overflow="hidden">
            <img
              src={image}
              alt={caption || title}
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                objectFit: 'contain',
              }}
            />
          </Card>
          <Text color={'$color10'} fontSize="$2" textAlign="center">
            {caption}
          </Text>
        </YStack>
      ) : null}
    </Card>
  )
}
