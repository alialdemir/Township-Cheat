import { useState } from 'react'
import { Text, YStack, Card, Button, XStack, Paragraph } from 'tamagui'

const FAQS = [
  {
    q: 'Telefonumdaki oyunu bir hesaba bağlamak zorunda mıyım?',
    a: 'Oyununuz zaten bir sosyal medya hesabına bağlıysa bu işlemi tekrar yapmanıza gerek yok. Doğrudan bilgisayar bağlantısı adımına geçebilirsiniz.',
  },
  {
    q: 'Bilgisayarımda oyun kurulu olmak zorunda mı?',
    a: 'Evet. Township bilgisayarınızda kurulu olmalı ve telefonunuzdaki oyunla aynı hesaba bağlanmalıdır.',
  },
  {
    q: 'Mac ve Windows dışında kullanabilir miyim?',
    a: 'Bu işlem yalnızca Windows ve macOS bilgisayarlarda desteklenmektedir. Telefon ve tablet üzerinden yapılamaz.',
  },
  {
    q: 'Tarayıcıdan devam edersem dosyayı nasıl bulacağım?',
    a: 'Dosya seç butonuna bastığınızda bilgisayarınızın dosya seçme ekranı açılır. GameInfo.xml dosyasını seçerek devam edebilirsiniz.',
  },
  {
    q: 'Masaüstü uygulamasında dosya seçmem gerekir mi?',
    a: 'Hayır. Desteklenen masaüstü uygulaması gerekli dosyayı bilgisayarınızdan otomatik olarak okuyabilir. Gerekli dosya erişim izinlerini vermeniz gerekebilir.',
  },
  {
    q: 'Dosyamı seçtikten sonra ne olacak?',
    a: 'Dosyanız sisteme gönderilir ve doğrulanır. İşlem başarılı olduğunda bağlantınız onaylanır.',
  },
  {
    q: 'Oyun hesabımın şifresini vermem gerekiyor mu?',
    a: 'Hayır. Bu işlem için sosyal medya hesabınızın şifresini veya oyun giriş bilgilerinizi istemiyoruz.',
  },
  {
    q: 'İşlem sırasında oyunum açık kalabilir mi?',
    a: 'Hayır. Dosyanın doğru şekilde okunabilmesi için bilgisayarınızdaki Township oyununu tamamen kapatmanız gerekir.',
  },
]

export const FAQSection = () => {
  const [active, setActive] = useState<number | null>(0)

  return (
    <YStack gap="$3">
      {FAQS.map((faq, index) => (
        <Card
          key={faq.q}
          borderColor={'$color5'}
          backgroundColor={'$background'}
          padding="$3"
          borderRadius="$4"
          cursor="pointer"
          onPress={() => setActive(active === index ? null : index)}
        >
          <Button unstyled>
            <XStack alignItems="center" justifyContent="space-between" gap="$3">
              <Text color={'$color12'} fontWeight="700" flex={1}>
                {faq.q}
              </Text>
              <Text color={'$green10'} fontSize="$6">
                {active === index ? '−' : '+'}
              </Text>
            </XStack>
          </Button>

          {active === index && (
            <Paragraph color={'$color10'} marginTop="$3" lineHeight={24}>
              {faq.a}
            </Paragraph>
          )}
        </Card>
      ))}
    </YStack>
  )
}
