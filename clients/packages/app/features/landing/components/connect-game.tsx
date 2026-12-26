'use client'

import { useState, type ReactNode } from 'react'
import { Core, Image } from '@my/ui'
import type { RefProps } from '../types'

const ConnectQuestion = ({
  onDownload,
  onSelect,
}: { onDownload: () => void; onSelect: (linked: boolean) => void }) => {
  const [linked, setLinked] = useState<boolean | null>(null)
  return (
    <Core.Card className="bg-surface-container-low gap-2">
      <Core.T v="title-md">1. Telefonunuzdaki oyun bir hesaba bağlı mı?</Core.T>
      <Core.T className="text-on-surface-variant">
        Oyununuz daha önce bir sosyal medya hesabına bağlandıysa ilk işlemi tekrar yapmanıza gerek
        yok.
      </Core.T>
      <Core.YStack className="sm:flex-row gap-3 mt-2">
        <Core.Button
          icon="check"
          variant="secondary"
          size="block"
          className="sm:flex-1"
          selected={linked === true}
          onPress={() => {
            setLinked(true)
            onSelect(true)
            onDownload()
          }}
        >
          Evet, bağlı
        </Core.Button>
        <Core.Button
          icon="smartphone"
          size="block"
          className="sm:flex-1"
          selected={linked === false}
          onPress={() => {
            setLinked(false)
            onSelect(false)
          }}
        >
          Hayır, bağlı değil
        </Core.Button>
      </Core.YStack>
    </Core.Card>
  )
}

const GameShot = ({ src, alt }: { src: string; alt: string }) => (
  <Core.View
    className="w-full mt-auto rounded-sm border border-outline-variant bg-surface-container-low overflow-hidden"
    style={{ aspectRatio: 1.6 }}
  >
    <Image
      src={src}
      width="100%"
      height="100%"
      objectFit="cover"
      alt={alt}
    />
  </Core.View>
)

const PhoneStep = ({
  n,
  title,
  image,
  children,
}: { n: number; title: string; image: string; children: ReactNode }) => (
  <Core.Card className="w-full lg:flex-1 gap-3">
    <Core.XStack className="items-center gap-3">
      <Core.NumberBadge
        n={n}
        size={40}
      />
      <Core.T
        v="title-md"
        className="flex-1"
      >
        {title}
      </Core.T>
    </Core.XStack>
    <Core.T className="text-on-surface-variant mb-1">{children}</Core.T>
    <GameShot
      src={image}
      alt={title}
    />
  </Core.Card>
)

export const ConnectGame = ({ sectionRef, onDownload }: RefProps & { onDownload: () => void }) => {
  const [linked, setLinked] = useState<boolean | null>(true)

  return (
    <Core.Section
      sectionRef={sectionRef}
      className="bg-surface"
    >
      <Core.Heading
        eyebrow="KOLAY BAĞLANTI"
        title="Oyununuzu bağlayın"
        subtitle="Birkaç basit adımda oyununuzu tanıtalım. Endişelenmeyin, her aşamada size yardımcı olacağız."
      />

      <ConnectQuestion
        onDownload={onDownload}
        onSelect={setLinked}
      />

      {!linked ? (
        <>
          <Core.Heading
            small
            title="Telefonunuzdaki oyunu hazırlayın"
            subtitle="Oyundan Ayarlar menüsüne girip İlerlemeyi Kaydet(Save Progress) üzerinden sosyal medya hesabınızı bağlayın. Bu işlemi yalnızca bir kez yapmanız yeterlidir."
          />

          <Core.YStack className="lg:flex-row gap-5">
            <PhoneStep
              n={1}
              title="Ayarlar menüsünü açın"
              image="/icons/settings-menu.png"
            >
              Telefonunuzda Township oyununu açın. Sağ üstteki mavi menü simgesine basın ve açılan
              çubuktan yeşil <Core.B>Ayarlar (Dişli)</Core.B> ikonuna dokunun.
            </PhoneStep>

            <PhoneStep
              n={2}
              title={'"Save Progress"e tıklayın'}
              image="/icons/settings.png"
            >
              Açılan <Core.B>Ayarlar</Core.B> penceresinde sağ taraftaki mavi{' '}
              <Core.B> İlerlemeyi Kaydet (Save Progress) </Core.B>butonuna tıklayın.
            </PhoneStep>

            <PhoneStep
              n={3}
              title="Sosyal medya hesabına bağlayın"
              image="/icons/save-process.png"
            >
              Karşınıza gelen ekranda size uygun olan <Core.B>sosyal medya ile giriş</Core.B>{' '}
              seçeneğine tıklayıp hesabınıza bağlanarak ilerlemenizi kaydedin.
            </PhoneStep>
          </Core.YStack>

          <Core.Card className="bg-surface-container-low flex-row items-center gap-4 p-5">
            <Core.NumberBadge
              n={4}
              size={40}
            />

            <Core.YStack className="flex-1">
              <Core.T v="title-md">Telefonunuzdaki oyunu kapatın</Core.T>
              <Core.T className="text-on-surface-variant">
                Sosyal medya bağlantısını tamamladıktan sonra, senkronizasyon çakışması olmaması
                için telefonunuzdaki ve diğer cihazlardaki Township oyununu tamamen kapatın.
              </Core.T>
            </Core.YStack>
          </Core.Card>
        </>
      ) : null}
    </Core.Section>
  )
}
