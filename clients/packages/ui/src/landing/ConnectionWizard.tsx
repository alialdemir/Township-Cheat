import { useState, useRef } from 'react'
import { YStack, Card, H3, Paragraph, XStack, Separator, Text, Anchor } from 'tamagui'
import { BrandButton, PrimaryButton } from '../components'
import { PageContainer } from './PageContainer'
import { SectionTitle } from './SectionTitle'
import { StepCard } from './StepCard'
import { useRouter } from 'next/navigation'

type Method = 'desktop' | 'browser'
type Platform = 'windows' | 'macos'
type UploadStatus = 'idle' | 'uploading' | 'success' | 'error'

const PHONE_STEPS = [
  {
    title: 'Oyunun ayarlarını açın',
    description:
      'Telefonunuzda Township oyununu açın. Ekranın sağ üst köşesindeki menü simgesine basın daha sonra ayarlar simgesine dokunun.',
    image: '/icons/settings.png',
    caption: 'Görsel 1: Township ayarlar ekranı',
  },
  {
    title: 'İlerlemenizi kaydedin',
    description:
      'Ardından İlerlemenizi Kaydet butonuna basın. Oyununuzu hangi sosyal medya hesabına bağlamak istiyorsanız onu seçin ve bağlantıyı tamamlayın.\n\n\n',
    image: '/icons/save-process.png',
    caption: 'Görsel 2: İlerlemenizi Kaydet ekranı',
  },
]

export const ConnectionWizard = ({
  isBackendEnabled,
  loginWithGameFile,
  readFileAsText,
  saveSession,
}: {
  isBackendEnabled: () => {}
  loginWithGameFile: (file: File) => {}
  readFileAsText: (file: File) => {}
  saveSession: (session: {
    townTag: string
    townName: string
    level: number
    fileNames: string[]
    connectedAt: string
  }) => {}
}) => {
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
              <XStack gap="$3" width="50%">
                <BrandButton
                  label="✓ Evet, bağlı"
                  variant={linked === true ? 'primary' : 'ghost'}
                  onPress={() => {
                    setLinked(true)
                    scrollTo('bilgisayar')
                  }}
                />

                <BrandButton
                  label="📱 Hayır, bağlı değil"
                  variant={linked === false ? 'primary' : 'ghost'}
                  onPress={() => {
                    setLinked(false)
                    scrollTo('telefon-adimlari')
                  }}
                />
              </XStack>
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
                backgroundColor="$green2"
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
              backgroundColor="$green2"
              borderColor={'$green9'}
              padding="$4"
              gap="$3"
              borderRadius="$5"
            >
              <H3 color={'$color12'}>⚠️ Yalnızca Windows ve macOS</H3>
              <Paragraph color={'$color12'}>
                Bu işlem Android, iPhone veya tablet üzerinden yapılamaz. Windows veya macOS işletim
                sistemine sahip bir bilgisayar kullanmanız gerekir. Sadece resmi siteyi kullanın
                başka siteden indirmeyin.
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
                    <XStack width="51%">
                      <BrandButton
                        key={item}
                        label={item === 'windows' ? '⊞ Windows' : ' macOS'}
                        variant={platform === item ? 'primary' : 'ghost'}
                        onPress={() => {
                          setPlatform(item)
                          setFile(null)
                          setStatus('idle')
                        }}
                      />
                    </XStack>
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
                          {status === 'uploading'
                            ? 'Dosyanız kontrol ediliyor...'
                            : 'GameInfo.xml dosyasını seç'}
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
                          label={
                            status === 'uploading' ? 'Dosyanız kontrol ediliyor...' : '📂 Dosya seç'
                          }
                          tone="outline"
                          onPress={() => fileRef.current?.click()}
                        />
                      </YStack>
                    )}

                    {status === 'success' && (
                      <Card backgroundColor="$green2" padding="$3">
                        <Text color={'$green10'} fontWeight="800">
                          ✓ Dosyanız başarıyla gönderildi.
                        </Text>
                        <Paragraph color={'$color12'}>
                          Bağlantınız doğrulandı. Bir sonraki aşamaya geçebilirsiniz.
                        </Paragraph>
                      </Card>
                    )}

                    {status === 'error' && (
                      <Card backgroundColor="$red2" padding="$3">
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
