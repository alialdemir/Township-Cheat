import { YStack, XStack, H1, Paragraph, Text } from 'tamagui'
import { BrandButton } from '../components'
import { PageContainer } from './PageContainer'
import { QuickUploadButton } from './QuickUploadButton'
import { scrollTo } from '../utils'

export const LandingHero = ({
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
  return (
    <YStack backgroundColor={'$green2'} paddingVertical="$7">
      <PageContainer>
        <XStack flexWrap="wrap" alignItems="center" gap="$5">
          <YStack flex={1} minWidth={280} gap="$4">
            <H1 color={'$color12'} fontSize="$10" lineHeight={54}>
              Township için ihtiyacınız olan her şey!
            </H1>

            <Paragraph color={'$color12'} fontSize="$5" lineHeight={28}>
              Township deneyiminizi kolaylaştırın. Basit adımlarla hesabınızı bağlayın ve
              ihtiyacınıza uygun seçenekleri keşfedin.
            </Paragraph>

            <XStack flexWrap="wrap" gap="$3" items="flex-start">
              <XStack>
                <QuickUploadButton
                  label="GameInfo.xml yükle ve başla →"
                  tone="primary"
                  isBackendEnabled={isBackendEnabled}
                  loginWithGameFile={loginWithGameFile}
                  readFileAsText={readFileAsText}
                  saveSession={saveSession}
                />
              </XStack>

              <XStack>
                <BrandButton
                  label="Adımları incele"
                  variant="ghost"
                  onPress={() => scrollTo('nasil-calisir')}
                />
              </XStack>
            </XStack>
            <Text color="$color10" fontSize="$2">
              Dosyayı biliyorsan seç, doğrulanınca mağazaya geçersin. İlk kez yapacaksan aşağıdaki
              adımları izle.
            </Text>

            <XStack flexWrap="wrap" gap="$3">
              {['Kolay kullanım', 'Adım adım anlatım', 'Destek'].map((item) => (
                <Text key={item} color={'$color12'} fontWeight="600">
                  <Text color="$green9">✓</Text> {item}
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
