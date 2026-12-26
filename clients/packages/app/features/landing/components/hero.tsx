'use client'

import type { ReactNode } from 'react'
import { Core, Image } from '@my/ui'
import type { GoToProps } from '../types'

const Feature = ({ children }: { children: ReactNode }) => (
  <Core.XStack className="items-center gap-2">
    <Core.Icon
      name="check"
      color="primary"
    />
    <Core.T v="label-md">{children}</Core.T>
  </Core.XStack>
)

const HeroVisual = () => (
  <Core.YStack className="w-full rounded-card border border-outline-variant bg-surface-container-low p-3">
    <Core.View
      className="w-full rounded-sm overflow-hidden bg-surface"
      style={{ aspectRatio: 1.6 }}
    >
      <Image
        src="/icons/hero.jpg"
        width="100%"
        height="100%"
        objectFit="cover"
        alt="Township Market Desktop"
      />
    </Core.View>
    <Core.XStack className="pt-3 px-1 justify-between items-center flex-wrap gap-2">
      <Core.T v="title-md">Township Market Desktop v2.4</Core.T>
      <Core.T
        v="mono"
        className="tabular-nums text-primary"
      >
        Windows 10/11 • macOS 12+
      </Core.T>
    </Core.XStack>
  </Core.YStack>
)

export const Hero = ({ goTo }: GoToProps) => (
  <Core.Section className="bg-surface">
    <Core.YStack className="lg:flex-row gap-8 items-center">
      <Core.YStack className="w-full lg:flex-1 gap-5">
        <Core.View className="self-start rounded-full border border-outline-variant bg-surface-container-low px-3 py-1">
          <Core.T
            v="label-sm"
            className="text-primary"
          >
            Windows & macOS Uygulaması v2.4
          </Core.T>
        </Core.View>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text renders as a div; role provides heading semantics */}
        <Core.T
          role="heading"
          v="display-lg"
        >
          Township için ihtiyacınız olan her şey!
        </Core.T>
        <Core.T
          v="body-lg"
          className="text-on-surface-variant"
        >
          Township deneyiminizi kolaylaştırın. Uygulamamızı bilgisayarınıza indirin, hesabınızı
          güvenle bağlayın ve tüm mağaza paketlerini tek tıkla köyünüze senkronize edin.
        </Core.T>
        <Core.XStack className="gap-3 flex-wrap">
          <Core.Button
            icon="desktop_windows"
            onPress={() => goTo('download')}
          >
            Desktop App İndir
          </Core.Button>
          <Core.Button
            variant="outline"
            onPress={() => goTo('how')}
          >
            Adımları İncele
          </Core.Button>
        </Core.XStack>
        <Core.T className="text-on-surface-variant">
          Resmi uygulama üzerinden güvenli bağlantı. İlk kez kuracaksanız aşağıdaki adımları
          izleyin.
        </Core.T>
        <Core.XStack className="gap-5 flex-wrap">
          <Feature>Kolay kurulum</Feature>
          <Feature>Adım adım anlatım</Feature>
          <Feature>Otomatik Sync</Feature>
        </Core.XStack>
      </Core.YStack>
      <Core.View className="w-full lg:flex-1">
        <HeroVisual />
      </Core.View>
    </Core.YStack>
  </Core.Section>
)
