import { YStack, Text, H2, Paragraph } from 'tamagui'

export const SectionTitle = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) => {
  return (
    <YStack alignItems="center" gap="$2">
      {eyebrow && (
        <Text color={'$green10'} fontWeight="800" fontSize="$2">
          {eyebrow}
        </Text>
      )}
      <H2 color={'$color12'} textAlign="center" fontSize="$10">
        {title}
      </H2>
      {description && (
        <Paragraph color={'$color10'} textAlign="center" maxWidth={650} lineHeight={25}>
          {description}
        </Paragraph>
      )}
    </YStack>
  )
}
