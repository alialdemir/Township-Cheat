import { YStack, XStack, H3, Paragraph, Text } from 'tamagui'
import { PageContainer } from './PageContainer'
import { SectionTitle } from './SectionTitle'

export const HowItWorks = () => {
  const items = [
    {
      number: '1',
      icon: '🔗',
      title: 'Hesabınızı bağlayın',
      description:
        'Telefonunuzdaki oyunu bir sosyal medya hesabına bağlayarak ilerlemenizi güvenceye alın.',
    },
    {
      number: '2',
      icon: '💻',
      title: 'Bilgisayarınızda oyunu açın',
      description:
        'Windows veya macOS bilgisayarınızda aynı hesaba giriş yapıp oyunu tamamen kapatın.',
    },
    {
      number: '3',
      icon: '📄',
      title: 'Dosyanızı seçin veya otomatik okutun',
      description:
        'GameInfo.xml dosyasını masaüstü uygulamasıyla veya tarayıcıdan kolayca doğrulayın.',
    },
  ]

  return (
    <PageContainer>
      <YStack id="nasil-calisir" paddingVertical="$7" gap="$5">
        <SectionTitle
          eyebrow="NASIL ÇALIŞIR?"
          title="Karmaşık işlemlerle uğraşmayın"
          description="Size gösterdiğimiz adımları takip edin. Bilgisayar kullanma konusunda uzman olmanıza gerek yok."
        />

        <XStack
          borderWidth={1}
          borderColor={'$color5'}
          borderRadius="$5"
          overflow="hidden"
          backgroundColor={'$background'}
          flexWrap="wrap"
        >
          {items.map((item, index) => (
            <YStack
              key={item.number}
              flex={1}
              minWidth={240}
              padding="$4"
              gap="$3"
              borderRightWidth={index !== 2 ? 1 : 0}
              borderColor={'$color5'}
            >
              <XStack justifyContent="space-between">
                <Text
                  backgroundColor={'$green9'}
                  color="$color1"
                  borderRadius="$10"
                  paddingHorizontal="$3"
                  paddingVertical="$2"
                  fontWeight="900"
                >
                  {item.number}
                </Text>
                <Text fontSize="$7">{item.icon}</Text>
              </XStack>
              <H3 color={'$color12'}>{item.title}</H3>
              <Paragraph color={'$color10'} lineHeight={23}>
                {item.description}
              </Paragraph>
            </YStack>
          ))}
        </XStack>
      </YStack>
    </PageContainer>
  )
}
