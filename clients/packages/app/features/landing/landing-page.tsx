'use client'

import React, { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { isBackendEnabled, loginWithGameFile } from '../../lib/backend-api'
import { readFileAsText, saveSession } from '../../lib/catalog'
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
import { BrandButton } from '@my/ui'
import { SiteFooter } from '../site-footer'

type Platform = 'windows' | 'macos'
type Method = 'desktop' | 'browser'
type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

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
    <BrandButton
      label={typeof children === 'string' ? children : ''}
      size="$5"
      opacity={disabled ? 0.5 : 1}
      disabled={disabled}
      onPress={onPress}
      {...(typeof children !== 'string' ? { children } : {})}
    />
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
      backgroundColor={'$background'}
      borderBottomWidth={1}
      borderColor={'$color5'}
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
          <Text fontWeight="900" fontSize="$5" color={'$color12'}>
            TOWNSHIP MARKET
          </Text>
        </XStack>

        {/* Desktop Navigation: 768px ve üzeri */}
        <XStack display="none" $md={{ display: 'flex' }} alignItems="center" gap="$4">
          <Anchor href="#nasil-calisir" color={'$color10'}>
            Nasıl Çalışır?
          </Anchor>
          <Anchor href="#baglan" color={'$color10'}>
            Kolay Bağlantı
          </Anchor>
          <Anchor href="#guvenlik" color={'$color10'}>
            Güvenlik
          </Anchor>
          <Anchor href="#sss" color={'$color10'}>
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
          backgroundColor={'$color2'}
          borderWidth={1}
          borderColor={'$color5'}
          onPress={() => setMenuOpen(!menuOpen)}
          aria-label="Menüyü aç veya kapat"
        >
          <Text fontSize="$6" color={'$color12'}>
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
          borderColor={'$color5'}
          backgroundColor={'$background'}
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
              color={'$color12'}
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

function QuickUploadButton({
  label = 'Zaten biliyorum: XML yükle',
  tone = 'outline',
}: {
  label?: string
  tone?: 'primary' | 'outline'
}) {
  const [status, setStatus] = useState<UploadStatus>('idle')
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const onPick = async (selected: File) => {
    if (!selected.name.toLowerCase().endsWith('.xml')) {
      setStatus('error')
      return
    }
    setStatus('uploading')
    try {
      if (isBackendEnabled()) {
        const session = await loginWithGameFile(selected)
        saveSession({
          townTag: session.user.cityId,
          townName: session.user.townName,
          level: 1,
          fileNames: [selected.name],
          connectedAt: new Date().toISOString(),
        })
      } else {
        const localRead = await readFileAsText(selected)
        if (!localRead.content.trim()) throw new Error('Boş dosya')
        const body = new FormData()
        body.append('files', selected)
        body.append('platform', 'browser')
        body.append('fileMeta', JSON.stringify({ name: localRead.name, size: localRead.size }))
        const response = await fetch('/api/connect', { method: 'POST', body })
        const data = await response.json()
        if (!response.ok || !data?.ok) throw new Error(data?.error || 'Dosya doğrulanamadı.')
        saveSession(data.session)
      }
      router.push('/store')
    } catch {
      setStatus('error')
    }
  }

  return (
    <YStack gap="$2">
      <input
        ref={inputRef}
        type="file"
        accept=".xml,application/xml,text/xml"
        style={{ display: 'none' }}
        onChange={(event) => {
          const selected = event.target.files?.[0]
          event.target.value = ''
          if (selected) void onPick(selected)
        }}
      />
      <BrandButton
        label={status === 'uploading' ? 'Dosyanız kontrol ediliyor...' : label}
        tone={tone}
        size="$5"
        disabled={status === 'uploading'}
        onPress={() => inputRef.current?.click()}
      />
      {status === 'error' ? (
        <Text color="$red10" fontSize="$2" fontWeight="700">
          Dosya doğrulanamadı. Lütfen geçerli bir GameInfo.xml seçin.
        </Text>
      ) : null}
    </YStack>
  )
}

function Hero() {
  return (
    <YStack backgroundColor={'$green2'} paddingVertical="$7">
      <PageContainer>
        <XStack flexWrap="wrap" alignItems="center" gap="$5">
          <YStack flex={1} minWidth={280} gap="$4">
            <XStack
              alignItems="center"
              alignSelf="flex-start"
              backgroundColor={'$background'}
              paddingHorizontal="$3"
              paddingVertical="$2"
              borderRadius="$10"
              gap="$2"
            >
              <Text>🌾</Text>
              <Text color={'$color12'} fontWeight="800" fontSize="$2">
                TOWNSHIP MARKET
              </Text>
            </XStack>

            <H1 color={'$color12'} fontSize="$10" lineHeight={54}>
              Township için ihtiyacınız olan her şey!
            </H1>

            <Paragraph color={'$color12'} fontSize="$5" lineHeight={28}>
              Township deneyiminizi kolaylaştırın. Basit adımlarla hesabınızı bağlayın ve
              ihtiyacınıza uygun seçenekleri keşfedin.
            </Paragraph>

            <XStack flexWrap="wrap" gap="$3" items="flex-start">
              <QuickUploadButton label="GameInfo.xml yükle ve başla →" tone="primary" />
              <BrandButton
                label="Adımları incele"
                tone="outline"
                size="$5"
                onPress={() => scrollTo('nasil-calisir')}
              />
            </XStack>
            <Text color={'$color10'} fontSize="$2">
              Dosyayı biliyorsan seç, doğrulanınca mağazaya geçersin. İlk kez yapacaksan aşağıdaki adımları izle.
            </Text>

            <XStack flexWrap="wrap" gap="$3">
              {['Kolay kullanım', 'Adım adım anlatım', 'Destek'].map((item) => (
                <Text key={item} color={'$color12'} fontWeight="600">
                  ✓ {item}
                </Text>
              ))}
            </XStack>
          </YStack>
          <YStack
            flex={1}
            minWidth={280}
            backgroundColor={'$background'}
            borderRadius="$5"
            borderWidth={1}
            borderColor={'$color5'}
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
          <Text color={'$color10'} fontSize="$2">
            {caption}
          </Text>
        </YStack>
      ) : (
        <YStack backgroundColor={'$color2'} padding="$4" borderRadius="$4" alignItems="center">
          <Text color={'$green10'} fontWeight="700">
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
         
          borderColor={'$color5'}
          backgroundColor={'$background'}
          padding="$3"
          borderRadius="$4"
        >
          <Button unstyled onPress={() => setActive(active === index ? null : index)}>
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

function ConnectionWizard() {
  const [linked, setLinked] = useState<boolean | null>(null)
  const [method, setMethod] = useState<Method | null>(null)
  const [platform, setPlatform] = useState<Platform | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [status, setStatus] = useState<UploadStatus>('idle')
  const fileRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const selectMethod = (value: Method) => {
    setMethod(value)
    setPlatform(null)
    setFile(null)
    setStatus('idle')
  }

  const connectFiles = async (selected: File) => {
    if (!platform) return
    if (!selected.name.toLowerCase().endsWith('.xml')) {
      setStatus('error')
      return
    }

    setStatus('uploading')

    try {
      if (isBackendEnabled()) {
        // Gerçek backend: XML yükleyerek JWT + sahiplik doğrulaması yapılır.
        const session = await loginWithGameFile(selected)
        saveSession({
          townTag: session.user.cityId,
          townName: session.user.townName,
          level: 1,
          fileNames: [selected.name],
          connectedAt: new Date().toISOString(),
        })
        setStatus('success')
        router.push('/store')
        return
      }

      // Demo modu: dosyayı önce tarayıcıda oku, ardından doğrulama isteği gönder.
      const localRead = await readFileAsText(selected)
      if (!localRead.content.trim()) {
        throw new Error('Boş dosya')
      }

      const body = new FormData()
      body.append('files', selected)
      body.append('platform', platform)
      body.append('fileMeta', JSON.stringify({ name: localRead.name, size: localRead.size }))

      const response = await fetch('/api/connect', {
        method: 'POST',
        body,
      })
      const data = await response.json()
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || 'Dosya doğrulanamadı.')
      }

      saveSession(data.session)
      setStatus('success')
      router.push('/store')
    } catch {
      setStatus('error')
    }
  }

  const uploadFile = async () => {
    if (!file) return
    await connectFiles(file)
  }

  const desktopConnect = async () => {
    // Masaüstü köprüsü olmadığından dosyayı kullanıcı seçtirerek aynı akışla devam ettir.
    fileRef.current?.click()
  }

  return (
    <YStack
      id="baglan"
      backgroundColor={'$color2'}
      borderTopWidth={1}
      borderBottomWidth={1}
      borderColor={'$color5'}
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
           
            borderColor={'$color5'}
            backgroundColor={'$background'}
            padding="$4"
            gap="$4"
            borderRadius="$5"
          >
            <H3 color={'$color12'}>1. Telefonunuzdaki oyun bir hesaba bağlı mı?</H3>

            <Paragraph color={'$color10'}>
              Oyununuz daha önce bir sosyal medya hesabına bağlandıysa ilk işlemi tekrar yapmanıza
              gerek yok.
            </Paragraph>

            <XStack gap="$3" flexWrap="wrap">
              <BrandButton
                label="✓ Evet, bağlı"
                tone={linked === true ? 'primary' : 'outline'}
                flex={1}
                minWidth={180}
                onPress={() => {
                  setLinked(true)
                  scrollTo('bilgisayar')
                }}
              />

              <BrandButton
                label="📱 Hayır, bağlı değil"
                tone={linked === false ? 'primary' : 'outline'}
                flex={1}
                minWidth={180}
                onPress={() => {
                  setLinked(false)
                  scrollTo('telefon-adimlari')
                }}
              />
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
                backgroundColor='$green2'
                borderColor={'$green9'}
               
                padding="$4"
                borderRadius="$4"
              >
                <Text color={'$color12'} fontWeight="800">
                  ℹ️ Önemli
                </Text>
                <Paragraph color={'$color12'}>
                  Telefonunuzdaki oyunla bilgisayarınızdaki oyunu aynı sosyal medya hesabına
                  bağlamanız gerekiyor.
                </Paragraph>
              </Card>
            </YStack>
          )}

          <Separator borderColor={'$color5'} />

          {/* Bilgisayar */}
          <YStack id="bilgisayar" gap="$4">
            <SectionTitle
              eyebrow="BİLGİSAYARINIZDA"
              title="Şimdi bilgisayarınıza geçin"
              description="Township'in bilgisayar sürümünü kullanarak telefonunuzdaki oyun ilerlemenizi bilgisayarınıza aktarın."
            />

            <Card
              backgroundColor='$green2'
              borderColor={'$green9'}
             
              padding="$4"
              gap="$3"
              borderRadius="$5"
            >
              <H3 color={'$color12'}>⚠️ Yalnızca Windows ve macOS</H3>
              <Paragraph color={'$color12'}>
                Bu işlem Android, iPhone veya tablet üzerinden yapılamaz. Windows veya macOS işletim
                sistemine sahip bir bilgisayar kullanmanız gerekir.
              </Paragraph>
              <Anchor
                href="https://playrix.com/games/township"
                target="_blank"
                color={'$green10'}
                fontWeight="800"
              >
                Township resmi web sitesini ziyaret edin ↗
              </Anchor>
            </Card>

            <H3 color={'$color12'}>Nasıl devam etmek istiyorsunuz?</H3>

            <XStack flexWrap="wrap" gap="$3">
              <Card
                flex={1}
                minWidth={240}
               
                borderColor={method === 'desktop' ? '$green9' : '$color5'}
                borderWidth={method === 'desktop' ? 2 : 1}
                backgroundColor={'$background'}
                padding="$4"
                gap="$3"
              >
                <Text fontSize="$8">💻</Text>
                <H3 color={'$color12'}>Masaüstü uygulaması</H3>
                <Paragraph color={'$color10'}>
                  Uygulamayı bilgisayarınıza kurduysanız dosyanız otomatik olarak okunabilir.
                </Paragraph>
                <BrandButton
                  label="Uygulamayı kullan →"
                  tone={method === 'desktop' ? 'primary' : 'outline'}
                  onPress={() => selectMethod('desktop')}
                />
              </Card>

              <Card
                flex={1}
                minWidth={240}
               
                borderColor={method === 'browser' ? '$green9' : '$color5'}
                borderWidth={method === 'browser' ? 2 : 1}
                backgroundColor={'$background'}
                padding="$4"
                gap="$3"
              >
                <Text fontSize="$8">🌐</Text>
                <H3 color={'$color12'}>İnternet tarayıcısı</H3>
                <Paragraph color={'$color10'}>
                  Uygulama kurmadan devam edin. Dosyanızı kendiniz seçin.
                </Paragraph>
                <BrandButton
                  label="Tarayıcıdan devam et →"
                  tone={method === 'browser' ? 'primary' : 'outline'}
                  onPress={() => selectMethod('browser')}
                />
              </Card>
            </XStack>

            {/* Platform ve dosya işlemi */}
            {method && (
              <Card
               
                borderColor={'$color5'}
                backgroundColor={'$background'}
                padding="$4"
                gap="$4"
                borderRadius="$5"
              >
                <H3 color={'$color12'}>İşletim sisteminizi seçin</H3>

                <XStack gap="$3">
                  {(['windows', 'macos'] as Platform[]).map((item) => (
                    <BrandButton
                      key={item}
                      label={item === 'windows' ? '⊞ Windows' : ' macOS'}
                      tone={platform === item ? 'primary' : 'outline'}
                      flex={1}
                      onPress={() => {
                        setPlatform(item)
                        setFile(null)
                        setStatus('idle')
                      }}
                    />
                  ))}
                </XStack>

                {platform && (
                  <YStack gap="$3">
                    <Separator borderColor={'$color5'} />

                    <H3 color={'$color12'}>Oyununuzu tamamen kapatın</H3>
                    <Paragraph color={'$color10'}>
                      Devam etmeden önce bilgisayarınızdaki Township oyununu tamamen kapatın. Oyun
                      açıkken dosya okunmamalıdır.
                    </Paragraph>

                    <Text color={'$color12'} fontWeight="800">
                      {platform === 'macos' ? 'macOS dosya konumu' : 'Windows dosya konumu'}
                    </Text>

                    <Card backgroundColor={'$color2'} padding="$3">
                      <Text color={'$color12'} fontSize="$2">
                        {platform === 'macos'
                          ? '~/Library/Containers/com.playrix.township-mac/Data/Documents/GameInfo.xml'
                          : '%LOCALAPPDATA%\\Packages\\Playrix.Township_...\\LocalState\\GameInfo.xml'}
                      </Text>
                    </Card>

                    {method === 'desktop' ? (
                      <YStack gap="$3">
                        <Paragraph color={'$color10'}>
                          Masaüstü uygulaması, seçtiğiniz işletim sistemine göre GameInfo.xml
                          dosyasını bilgisayarınızdan otomatik olarak okumaya çalışır.
                        </Paragraph>
                        <input
                          type="file"
                          accept=".xml,application/xml,text/xml"
                          style={{ display: 'none' }}
                          onChange={(event) => {
                            const selected = event.target.files?.[0]
                            event.target.value = ''
                            if (!selected) return
                            if (!selected.name.toLowerCase().endsWith('.xml')) {
                              setStatus('error')
                              return
                            }
                            void connectFiles(selected)
                          }}
                        />
                        <PrimaryButton disabled={status === 'uploading'} onPress={desktopConnect}>
                          {status === 'uploading' ? 'Dosyanız kontrol ediliyor...' : 'GameInfo.xml dosyasını seç'}
                        </PrimaryButton>
                      </YStack>
                    ) : (
                      <YStack gap="$3">
                        <Paragraph color={'$color10'}>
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
                            event.target.value = ''
                            if (!selected) return
                            if (!selected.name.toLowerCase().endsWith('.xml')) {
                              setStatus('error')
                              return
                            }
                            void connectFiles(selected)
                          }}
                        />

                        <BrandButton
                          label={status === 'uploading' ? 'Dosyanız kontrol ediliyor...' : '📂 Dosya seç'}
                          tone="outline"
                          onPress={() => fileRef.current?.click()}
                        />
                      </YStack>
                    )}

                    {status === 'success' && (
                      <Card backgroundColor='$green2' padding="$3">
                        <Text color={'$green10'} fontWeight="800">
                          ✓ Dosyanız başarıyla gönderildi.
                        </Text>
                        <Paragraph color={'$color12'}>
                          Bağlantınız doğrulandı. Bir sonraki aşamaya geçebilirsiniz.
                        </Paragraph>
                      </Card>
                    )}

                    {status === 'error' && (
                      <Card backgroundColor='$red2' padding="$3">
                        <Text color={'$red10'} fontWeight="800">
                          İşlem tamamlanamadı.
                        </Text>
                        <Paragraph color={'$color12'}>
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


export function LandingPage() {
  return (
    <YStack flex={1} backgroundColor={'$background'}>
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

      <SiteFooter />
    </YStack>
  )
}
