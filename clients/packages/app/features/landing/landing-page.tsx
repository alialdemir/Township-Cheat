'use client'

import React, { useRef, useState } from 'react'
import {
  Anchor,
  Button,
  Card,
  H1,
  H2,
  H3,
  Paragraph,
  Separator,
  Text,
  XStack,
  YStack,
} from 'tamagui'

type Platform = 'windows' | 'macos'
type Method = 'desktop' | 'browser'
type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

const C = {
  primary: '#2F8F4E',
  primaryDark: '#1F6B39',
  hero: '#EAF7EE',
  background: '#FFFDF7',
  surface: '#FFFFFF',
  band: '#F5FAF6',
  text: '#1F3326',
  muted: '#5E7267',
  border: '#DCE8E0',
  success: '#2F8F4E',
  danger: '#A33B2C',
}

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

const PHONE_STEPS = [
  {
    title: 'Oyunun ayarlarını açın',
    description:
      'Telefonunuzda Township oyununu açın. Ekranın sol üst köşesindeki ayarlar simgesine dokunun.',
    image: '/images/image_1.png',
    caption: 'Görsel 1: Township ayarlar ekranı',
  },
  {
    title: 'İlerlemenizi kaydedin',
    description:
      'İlerlemenizi Kaydet butonuna basın. Oyununuzu hangi sosyal medya hesabına bağlamak istiyorsanız onu seçin ve bağlantıyı tamamlayın.',
    image: '/images/image_2.png',
    caption: 'Görsel 2: İlerlemenizi Kaydet ekranı',
  },
]

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <YStack alignItems="center" gap="$2">
      {eyebrow && (
        <Text color={C.primaryDark} fontWeight="800" fontSize="$2">
          {eyebrow}
        </Text>
      )}
      <H2 color={C.text} textAlign="center" fontSize="$8">
        {title}
      </H2>
      {description && (
        <Paragraph color={C.muted} textAlign="center" maxWidth={650} lineHeight={25}>
          {description}
        </Paragraph>
      )}
    </YStack>
  )
}

function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <YStack width="100%" maxWidth={1120} alignSelf="center" paddingHorizontal="$4">
      {children}
    </YStack>
  )
}

function PrimaryButton({
  children,
  onPress,
  disabled,
}: {
  children: React.ReactNode
  onPress?: () => void
  disabled?: boolean
}) {
  return (
    <Button
      size="$5"
      // backgroundColor={C.primary}
      color={C.text}
      fontWeight="800"
      // borderColor={C.primaryDark}
      borderWidth={1}
      disabled={disabled}
      opacity={disabled ? 0.5 : 1}
      onPress={onPress}
      pressStyle={{ opacity: 0.8, scale: 0.98 }}
      hoverStyle={{ backgroundColor: '#F5C45D' }}
    >
      {children}
    </Button>
  )
}
function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavigate = (id: string) => {
    setMenuOpen(false)
    scrollTo(id)
  }

  return (
    <YStack
      width="100%"
      backgroundColor={C.surface}
      borderBottomWidth={1}
      borderColor={C.border}
      zIndex={100}
    >
      <XStack
        width="100%"
        paddingHorizontal="$4"
        paddingVertical="$3"
        alignItems="center"
        justifyContent="space-between"
      >
        {/* Logo */}
        <XStack alignItems="center" gap="$3">
          <img
            src="/icons/logo.jpeg"
            alt="Township Market"
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              objectFit: 'cover',
            }}
          />
          <Text fontWeight="900" fontSize="$5" color={C.text}>
            TOWNSHIP MARKET
          </Text>
        </XStack>

        {/* Desktop Navigation: 768px ve üzeri */}
        <XStack display="none" $md={{ display: 'flex' }} alignItems="center" gap="$4">
          <Anchor href="#nasil-calisir" color={C.muted}>
            Nasıl Çalışır?
          </Anchor>
          <Anchor href="#baglan" color={C.muted}>
            Kolay Bağlantı
          </Anchor>
          <Anchor href="#guvenlik" color={C.muted}>
            Güvenlik
          </Anchor>
          <Anchor href="#sss" color={C.muted}>
            Yardım
          </Anchor>
          <PrimaryButton onPress={() => handleNavigate('baglan')}>Hemen başlayın →</PrimaryButton>
        </XStack>

        {/* Mobile Hamburger: 768px altı */}
        <Button
          display="flex"
          $md={{ display: 'none' }}
          circular
          size="$4"
          backgroundColor={C.band}
          color={C.text}
          borderWidth={1}
          borderColor={C.border}
          onPress={() => setMenuOpen(!menuOpen)}
          aria-label="Menüyü aç veya kapat"
        >
          <Text fontSize="$6" color={C.text}>
            {menuOpen ? '✕' : '☰'}
          </Text>
        </Button>
      </XStack>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <YStack
          display="flex"
          $md={{ display: 'none' }}
          padding="$4"
          gap="$3"
          borderTopWidth={1}
          borderColor={C.border}
          backgroundColor={C.surface}
        >
          {[
            { label: 'Nasıl Çalışır?', id: 'nasil-calisir' },
            { label: 'Kolay Bağlantı', id: 'baglan' },
            { label: 'Güvenlik', id: 'guvenlik' },
            { label: 'Yardım', id: 'sss' },
          ].map((item) => (
            <Anchor
              key={item.id}
              href={`#${item.id}`}
              color={C.text}
              paddingVertical="$2"
              onPress={() => setMenuOpen(false)}
            >
              {item.label}
            </Anchor>
          ))}

          <PrimaryButton onPress={() => handleNavigate('baglan')}>Hemen başlayın →</PrimaryButton>
        </YStack>
      )}
    </YStack>
  )
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

function Hero() {
  return (
    <YStack backgroundColor={C.hero} paddingVertical="$7">
      <PageContainer>
        <XStack flexWrap="wrap" alignItems="center" gap="$5">
          <YStack flex={1} minWidth={280} gap="$4">
            <XStack
              alignItems="center"
              alignSelf="flex-start"
              backgroundColor={C.surface}
              paddingHorizontal="$3"
              paddingVertical="$2"
              borderRadius="$10"
              gap="$2"
            >
              <Text>🌾</Text>
              <Text color={C.text} fontWeight="800" fontSize="$2">
                TOWNSHIP MARKET
              </Text>
            </XStack>

            <H1 color={C.text} fontSize="$10" lineHeight={54}>
              Township için ihtiyacınız olan her şey!
            </H1>

            <Paragraph color={C.text} fontSize="$5" lineHeight={28}>
              Township deneyiminizi kolaylaştırın. Basit adımlarla hesabınızı bağlayın ve
              ihtiyacınıza uygun seçenekleri keşfedin.
            </Paragraph>

            <XStack flexWrap="wrap" gap="$3">
              <PrimaryButton onPress={() => scrollTo('baglan')}>Hemen başlayın →</PrimaryButton>
              <Button
                size="$5"
                backgroundColor={C.surface}
                color={C.text}
                borderWidth={1}
                borderColor={C.border}
                onPress={() => scrollTo('nasil-calisir')}
              >
                Adımları incele
              </Button>
            </XStack>

            <XStack flexWrap="wrap" gap="$3">
              {['Kolay kullanım', 'Adım adım anlatım', 'Destek'].map((item) => (
                <Text key={item} color={C.text} fontWeight="600">
                  ✓ {item}
                </Text>
              ))}
            </XStack>
          </YStack>
          <YStack
            flex={1}
            minWidth={280}
            backgroundColor={C.surface}
            borderRadius="$5"
            borderWidth={1}
            borderColor={C.border}
            padding="$2"
            overflow="hidden"
          >
            <video
              src="/data/153c4475d9d93568698662cdaae6e9f8.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                objectFit: 'cover',
                borderRadius: 10,
                display: 'block',
              }}
            />
          </YStack>
        </XStack>
      </PageContainer>
    </YStack>
  )
}

function HowItWorks() {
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
          borderColor={C.border}
          borderRadius="$5"
          overflow="hidden"
          backgroundColor={C.surface}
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
              borderColor={C.border}
            >
              <XStack justifyContent="space-between">
                <Text
                  backgroundColor={C.primary}
                  color="white"
                  borderRadius="$10"
                  paddingHorizontal="$3"
                  paddingVertical="$2"
                  fontWeight="900"
                >
                  {item.number}
                </Text>
                <Text fontSize="$7">{item.icon}</Text>
              </XStack>
              <H3 color={C.text}>{item.title}</H3>
              <Paragraph color={C.muted} lineHeight={23}>
                {item.description}
              </Paragraph>
            </YStack>
          ))}
        </XStack>
      </YStack>
    </PageContainer>
  )
}

function StepCard({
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
}) {
  return (
    <Card
      flex={1}
      minWidth={260}
      bordered
      borderColor={C.border}
      backgroundColor={C.surface}
      padding="$4"
      gap="$3"
      borderRadius="$5"
    >
      <XStack alignItems="center" gap="$3">
        <Text
          backgroundColor={C.primary}
          color={C.text}
          borderRadius="$10"
          paddingHorizontal="$3"
          paddingVertical="$2"
          fontWeight="900"
        >
          {number}
        </Text>
        <H3 color={C.text} flex={1}>
          {title}
        </H3>
      </XStack>

      <Paragraph color={C.muted} lineHeight={24}>
        {description}
      </Paragraph>

      {image ? (
        <YStack gap="$2">
          <Card backgroundColor={C.band} bordered borderColor={C.border} overflow="hidden">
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
          <Text color={C.muted} fontSize="$2">
            {caption}
          </Text>
        </YStack>
      ) : (
        <YStack backgroundColor={C.band} padding="$4" borderRadius="$4" alignItems="center">
          <Text color={C.success} fontWeight="700">
            ✓ Bu adımda ekstra işlem yapmanıza gerek yok.
          </Text>
        </YStack>
      )}
    </Card>
  )
}

function FAQSection() {
  const [active, setActive] = useState<number | null>(0)

  return (
    <YStack gap="$3">
      {FAQS.map((faq, index) => (
        <Card
          key={faq.q}
          bordered
          borderColor={C.border}
          backgroundColor={C.surface}
          padding="$3"
          borderRadius="$4"
        >
          <Button unstyled onPress={() => setActive(active === index ? null : index)}>
            <XStack alignItems="center" justifyContent="space-between" gap="$3">
              <Text color={C.text} fontWeight="700" flex={1}>
                {faq.q}
              </Text>
              <Text color={C.primaryDark} fontSize="$6">
                {active === index ? '−' : '+'}
              </Text>
            </XStack>
          </Button>

          {active === index && (
            <Paragraph color={C.muted} marginTop="$3" lineHeight={24}>
              {faq.a}
            </Paragraph>
          )}
        </Card>
      ))}
    </YStack>
  )
}

function ConnectionWizard() {
  const [linked, setLinked] = useState<boolean | null>(null)
  const [method, setMethod] = useState<Method | null>(null)
  const [platform, setPlatform] = useState<Platform | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<UploadStatus>('idle')
  const fileRef = useRef<HTMLInputElement>(null)

  const selectMethod = (value: Method) => {
    setMethod(value)
    setPlatform(null)
    setFile(null)
    setStatus('idle')
  }

  const uploadFile = async () => {
    if (!file || !platform) return

    setStatus('uploading')

    try {
      const body = new FormData()
      body.append('file', file)
      body.append('platform', platform)

      // TODO: Backend endpoint adresini değiştir.
      const response = await fetch('/api/township/connect', {
        method: 'POST',
        body,
      })

      if (!response.ok) {
        throw new Error('Dosya doğrulanamadı.')
      }

      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const desktopConnect = async () => {
    // TODO: Electron veya Tauri bridge entegrasyonu.
    // Dosyayı uygulama içinden oku ve backend'e gönder.
    // Yalnızca başarılı doğrulama sonucunda success göster.
    setStatus('error')
  }

  return (
    <YStack
      id="baglan"
      backgroundColor={C.band}
      borderTopWidth={1}
      borderBottomWidth={1}
      borderColor={C.border}
      paddingVertical="$7"
      gap="$5"
    >
      <PageContainer>
        <YStack gap="$5">
          <SectionTitle
            eyebrow="KOLAY BAĞLANTI"
            title="Oyununuzu bağlayın"
            description="Birkaç basit adımda oyununuzu tanıtalım. Endişelenmeyin, her aşamada size yardımcı olacağız."
          />

          {/* Hesap bağlantısı */}
          <Card
            bordered
            borderColor={C.border}
            backgroundColor={C.surface}
            padding="$4"
            gap="$4"
            borderRadius="$5"
          >
            <H3 color={C.text}>1. Telefonunuzdaki oyun bir hesaba bağlı mı?</H3>

            <Paragraph color={C.muted}>
              Oyununuz daha önce bir sosyal medya hesabına bağlandıysa ilk işlemi tekrar yapmanıza
              gerek yok.
            </Paragraph>

            <XStack gap="$3" flexWrap="wrap">
              <Button
                flex={1}
                minWidth={180}
                backgroundColor={linked === true ? C.primary : C.band}
                color={linked === true ? 'white' : C.text}
                onPress={() => {
                  setLinked(true)
                  scrollTo('bilgisayar')
                }}
              >
                ✓ Evet, bağlı
              </Button>

              <Button
                flex={1}
                minWidth={180}
                backgroundColor={linked === false ? C.primary : C.band}
                color={linked === false ? 'white' : C.text}
                onPress={() => {
                  setLinked(false)
                  scrollTo('telefon-adimlari')
                }}
              >
                📱 Hayır, bağlı değil
              </Button>
            </XStack>
          </Card>

          {/* Telefon adımları */}
          {linked === false && (
            <YStack id="telefon-adimlari" gap="$4">
              <SectionTitle
                title="Telefonunuzdaki oyunu hazırlayın"
                description="Bu işlemi yalnızca bir kez yapmanız yeterlidir."
              />

              <XStack flexWrap="wrap" gap="$3">
                {PHONE_STEPS.map((step, index) => (
                  <StepCard key={step.title} number={index + 1} {...step} />
                ))}
              </XStack>

              <StepCard
                number={3}
                title="Telefonunuzdaki oyunu kapatın"
                description="Bağlantı tamamlandıktan sonra Township oyununu telefonunuzda tamamen kapatın."
              />

              <Card
                backgroundColor="#FFF4D8"
                borderColor={C.primary}
                bordered
                padding="$4"
                borderRadius="$4"
              >
                <Text color={C.text} fontWeight="800">
                  ℹ️ Önemli
                </Text>
                <Paragraph color={C.text}>
                  Telefonunuzdaki oyunla bilgisayarınızdaki oyunu aynı sosyal medya hesabına
                  bağlamanız gerekiyor.
                </Paragraph>
              </Card>
            </YStack>
          )}

          <Separator borderColor={C.border} />

          {/* Bilgisayar */}
          <YStack id="bilgisayar" gap="$4">
            <SectionTitle
              eyebrow="BİLGİSAYARINIZDA"
              title="Şimdi bilgisayarınıza geçin"
              description="Township'in bilgisayar sürümünü kullanarak telefonunuzdaki oyun ilerlemenizi bilgisayarınıza aktarın."
            />

            <Card
              backgroundColor="#FFF4D8"
              borderColor={C.primary}
              bordered
              padding="$4"
              gap="$3"
              borderRadius="$5"
            >
              <H3 color={C.text}>⚠️ Yalnızca Windows ve macOS</H3>
              <Paragraph color={C.text}>
                Bu işlem Android, iPhone veya tablet üzerinden yapılamaz. Windows veya macOS işletim
                sistemine sahip bir bilgisayar kullanmanız gerekir.
              </Paragraph>
              <Anchor
                href="https://playrix.com/games/township"
                target="_blank"
                color={C.primaryDark}
                fontWeight="800"
              >
                Township resmi web sitesini ziyaret edin ↗
              </Anchor>
            </Card>

            <H3 color={C.text}>Nasıl devam etmek istiyorsunuz?</H3>

            <XStack flexWrap="wrap" gap="$3">
              <Card
                flex={1}
                minWidth={240}
                bordered
                borderColor={method === 'desktop' ? C.primary : C.border}
                borderWidth={method === 'desktop' ? 2 : 1}
                backgroundColor={C.surface}
                padding="$4"
                gap="$3"
              >
                <Text fontSize="$8">💻</Text>
                <H3 color={C.text}>Masaüstü uygulaması</H3>
                <Paragraph color={C.muted}>
                  Uygulamayı bilgisayarınıza kurduysanız dosyanız otomatik olarak okunabilir.
                </Paragraph>
                <Button
                  backgroundColor={method === 'desktop' ? C.primary : C.band}
                  color={method === 'desktop' ? 'white' : C.text}
                  onPress={() => selectMethod('desktop')}
                >
                  Uygulamayı kullan →
                </Button>
              </Card>

              <Card
                flex={1}
                minWidth={240}
                bordered
                borderColor={method === 'browser' ? C.primary : C.border}
                borderWidth={method === 'browser' ? 2 : 1}
                backgroundColor={C.surface}
                padding="$4"
                gap="$3"
              >
                <Text fontSize="$8">🌐</Text>
                <H3 color={C.text}>İnternet tarayıcısı</H3>
                <Paragraph color={C.muted}>
                  Uygulama kurmadan devam edin. Dosyanızı kendiniz seçin.
                </Paragraph>
                <Button
                  backgroundColor={method === 'browser' ? C.primary : C.band}
                  color={method === 'browser' ? 'white' : C.text}
                  onPress={() => selectMethod('browser')}
                >
                  Tarayıcıdan devam et →
                </Button>
              </Card>
            </XStack>

            {/* Platform ve dosya işlemi */}
            {method && (
              <Card
                bordered
                borderColor={C.border}
                backgroundColor={C.surface}
                padding="$4"
                gap="$4"
                borderRadius="$5"
              >
                <H3 color={C.text}>İşletim sisteminizi seçin</H3>

                <XStack gap="$3">
                  {(['windows', 'macos'] as Platform[]).map((item) => (
                    <Button
                      key={item}
                      flex={1}
                      backgroundColor={platform === item ? C.primary : C.band}
                      color={platform === item ? 'white' : C.text}
                      onPress={() => {
                        setPlatform(item)
                        setFile(null)
                        setStatus('idle')
                      }}
                    >
                      {item === 'windows' ? '⊞ Windows' : ' macOS'}
                    </Button>
                  ))}
                </XStack>

                {platform && (
                  <YStack gap="$3">
                    <Separator borderColor={C.border} />

                    <H3 color={C.text}>Oyununuzu tamamen kapatın</H3>
                    <Paragraph color={C.muted}>
                      Devam etmeden önce bilgisayarınızdaki Township oyununu tamamen kapatın. Oyun
                      açıkken dosya okunmamalıdır.
                    </Paragraph>

                    <Text color={C.text} fontWeight="800">
                      {platform === 'macos' ? 'macOS dosya konumu' : 'Windows dosya konumu'}
                    </Text>

                    <Card backgroundColor={C.band} padding="$3">
                      <Text color={C.text} fontSize="$2">
                        {platform === 'macos'
                          ? '~/Library/Containers/com.playrix.township-mac/Data/Documents/GameInfo.xml'
                          : '%LOCALAPPDATA%\\Packages\\Playrix.Township_...\\LocalState\\GameInfo.xml'}
                      </Text>
                    </Card>

                    {method === 'desktop' ? (
                      <YStack gap="$3">
                        <Paragraph color={C.muted}>
                          Masaüstü uygulaması, seçtiğiniz işletim sistemine göre GameInfo.xml
                          dosyasını bilgisayarınızdan otomatik olarak okumaya çalışır.
                        </Paragraph>
                        <PrimaryButton onPress={desktopConnect}>Dosyamı otomatik bul</PrimaryButton>
                      </YStack>
                    ) : (
                      <YStack gap="$3">
                        <Paragraph color={C.muted}>
                          Dosya seç butonuna basın. Bilgisayarınızın dosya seçme ekranı açılacak.
                          GameInfo.xml dosyasını bulup seçmeniz yeterli.
                        </Paragraph>

                        <input
                          ref={fileRef}
                          type="file"
                          accept=".xml,application/xml,text/xml"
                          style={{ display: 'none' }}
                          onChange={(event) => {
                            const selected = event.target.files?.[0]
                            if (selected) {
                              setFile(selected)
                              setStatus('idle')
                            }
                          }}
                        />

                        <Button
                          backgroundColor={C.band}
                          color={C.text}
                          borderWidth={1}
                          borderColor={C.border}
                          onPress={() => fileRef.current?.click()}
                        >
                          📂 Dosya seç
                        </Button>

                        {file && (
                          <Card backgroundColor="#F0F7EE" padding="$3" gap="$2">
                            <Text color={C.success} fontWeight="800">
                              ✓ Dosya seçildi
                            </Text>
                            <Text color={C.text}>{file.name}</Text>
                            <Text color={C.muted} fontSize="$2">
                              {(file.size / 1024).toFixed(1)} KB
                            </Text>
                          </Card>
                        )}

                        <PrimaryButton
                          disabled={!file || status === 'uploading'}
                          onPress={uploadFile}
                        >
                          {status === 'uploading'
                            ? 'Dosyanız kontrol ediliyor...'
                            : 'Dosyayı gönder ve devam et'}
                        </PrimaryButton>
                      </YStack>
                    )}

                    {status === 'success' && (
                      <Card backgroundColor="#F0F7EE" padding="$3">
                        <Text color={C.success} fontWeight="800">
                          ✓ Dosyanız başarıyla gönderildi.
                        </Text>
                        <Paragraph color={C.text}>
                          Bağlantınız doğrulandı. Bir sonraki aşamaya geçebilirsiniz.
                        </Paragraph>
                      </Card>
                    )}

                    {status === 'error' && (
                      <Card backgroundColor="#FFF0EC" padding="$3">
                        <Text color={C.danger} fontWeight="800">
                          İşlem tamamlanamadı.
                        </Text>
                        <Paragraph color={C.text}>
                          Oyunun kapalı olduğunu ve doğru dosyayı seçtiğinizi kontrol edip tekrar
                          deneyin.
                        </Paragraph>
                      </Card>
                    )}
                  </YStack>
                )}
              </Card>
            )}
          </YStack>
        </YStack>
      </PageContainer>
    </YStack>
  )
}

function TrustSection() {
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
              <Paragraph color={C.text} flex={1}>
                {text}
              </Paragraph>
            </XStack>
          ))}
        </YStack>
      </YStack>
    </PageContainer>
  )
}

function Footer() {
  return (
    <YStack backgroundColor={C.band} paddingVertical="$6">
      <PageContainer>
        <YStack alignItems="center" gap="$3">
          <XStack items="center" gap="$2">
            <img
              src="/icons/logo.jpeg"
              alt="Township Market"
              style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }}
            />
            <Text color={C.text} fontWeight="900" fontSize="$5">
              TOWNSHIP MARKET
            </Text>
          </XStack>
          <Paragraph color={C.muted} textAlign="center">
            Yardıma ihtiyacınız mı var? Destek ekibimizle iletişime geçin.
          </Paragraph>
          <Text color={C.muted} fontSize="$2">
            © {new Date().getFullYear()} Township Market
          </Text>
        </YStack>
      </PageContainer>
    </YStack>
  )
}

export function LandingPage() {
  return (
    <YStack flex={1} backgroundColor={C.background}>
      <Header />
      <Hero />
      <HowItWorks />
      <ConnectionWizard />
      <TrustSection />

      <PageContainer>
        <YStack id="sss" paddingVertical="$7" gap="$4">
          <SectionTitle
            eyebrow="YARDIM"
            title="Sıkça sorulan sorular"
            description="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz."
          />
          <FAQSection />
        </YStack>
      </PageContainer>

      <Footer />
    </YStack>
  )
}
