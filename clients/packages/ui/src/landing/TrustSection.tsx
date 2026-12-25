import { Text, YStack, XStack, Paragraph } from 'tamagui'
import { PageContainer } from './PageContainer'
import { SectionTitle } from './SectionTitle'

export const TrustSection = () => {
  const items = [
    ['🔐', 'Sosyal medya şifrenizi istemiyoruz.'],
    ['📄', 'İşlemler başlamadan önce hangi dosyanın gerektiğini açıklıyoruz.'],
    ['✓', 'Dosyanızın gönderim ve doğrulama durumunu size bildiriyoruz.'],
    ['💬', 'Anlamadığınız bir adımda destek alabilirsiniz.'],
  ]

  return (
    <PageContainer>
      <YStack id="guvenlik" paddingVertical="$7" gap="$4">
        <SectionTitle
          title="Güvenli ve anlaşılır bir deneyim"
          description="Ne yapmanız gerektiğini her adımda açıkça gösteriyoruz."
        />

        <YStack gap="$3" maxWidth={700} width="100%" alignSelf="center">
          {items.map(([icon, text]) => (
            <XStack key={text} alignItems="center" gap="$3">
              <Text fontSize="$6">{icon}</Text>
              <Paragraph color={'$color12'} flex={1}>
                {text}
              </Paragraph>
            </XStack>
          ))}
        </YStack>
      </YStack>
    </PageContainer>
  )
}
