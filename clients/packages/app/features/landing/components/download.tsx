'use client'

import type { ReactNode } from 'react'
import { Core } from '@my/ui'
import { Linking, useWindowDimensions } from 'react-native'
import type { RefProps, SelectProps } from '../types'

const Warning = () => (
  <Core.YStack className="rounded-card border-2 border-secondary bg-surface p-5 gap-2">
    <Core.XStack className="items-center gap-2">
      <Core.Icon
        name="warning"
        size={18}
        color="secondary"
      />
      <Core.T
        v="title-md"
        className="text-secondary"
      >
        Şu an Windows ve macOS
      </Core.T>
    </Core.XStack>
    <Core.T>
      İndirme için Windows 10/11 veya macOS 12+ işletim sistemine sahip bir bilgisayar gerekir. Web
      ve mobil uygulamalar yakında.
    </Core.T>
  </Core.YStack>
)

const TownshipDownloadWarning = () => {
  const { width } = useWindowDimensions()
  const isWide = width >= 1024

  const openLink = () => {
    Linking.openURL('https://playrix.com/games/township')
  }

  return (
    <Core.Card
      style={{
        borderWidth: 1,
        borderColor: '$borderColor',
        backgroundColor: '$surface',
        padding: 24,
        gap: 16,
        width: '100%',
        flexDirection: isWide ? 'row' : 'column',
        alignItems: isWide ? 'center' : 'stretch',
      }}
    >
      <Core.YStack
        style={{
          width: '100%',
          flex: isWide ? 17 : undefined,
          minWidth: 0,
          gap: 12,
        }}
      >
        <Core.XStack
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Core.Icon
            name="warning"
            size={20}
            color="primary"
          />

          <Core.T v="title-md">Bilgisayarınızda Township kurulu değil mi?</Core.T>
        </Core.XStack>

        <Core.T tone="on-surface-variant">
          Desktop App'in köyünüzü tanıyabilmesi için Township oyununu resmi Playrix sayfasından
          bilgisayarınıza indirip aynı sosyal medya hesabıyla bir kez giriş yapmanız gerekir.
        </Core.T>
      </Core.YStack>

      <Core.YStack
        style={{
          width: '100%',
          flex: isWide ? 5 : undefined,
          minWidth: 0,
          justifyContent: 'center',
        }}
      >
        <Core.Pressable
          onPress={openLink}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              openLink()
            }
          }}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            width: '100%',
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '$primary',
            backgroundColor: '$surface',
            paddingHorizontal: 20,
            paddingVertical: 14,
            cursor: 'pointer',
          }}
        >
          <Core.Icon
            name="open_in_new"
            size={18}
            color="primary"
          />

          <Core.T
            v="label-lg"
            tone="primary"
            className="text-center"
          >
            Township Oyununu İndir
          </Core.T>
        </Core.Pressable>
      </Core.YStack>
    </Core.Card>
  )
}

const AppPerk = ({ icon, children }: { icon: string; children: ReactNode }) => (
  <Core.XStack className="items-center gap-[6px]">
    <Core.Icon
      name={icon}
      color="primary"
    />
    <Core.T v="label-sm">{children}</Core.T>
  </Core.XStack>
)

type DownloadButtonProps = {
  icon: string
  label: string
  size: string
  variant?: Core.ButtonVariant
  onPress: () => void
}

const DownloadButton = ({
  icon,
  label,
  size,
  variant = 'primary',
  onPress,
}: DownloadButtonProps) => {
  const { box, color } = Core.BUTTON_VARIANTS[variant]
  return (
    <Core.Pressable
      onPress={onPress}
      className={`flex-row items-center justify-between gap-3 rounded-full border px-5 py-[13px] ${box}`}
    >
      <Core.XStack className="items-center gap-[10px] shrink">
        <Core.Icon
          name={icon}
          size={18}
          color={color}
        />
        <Core.T
          v="label-md"
          tone={color}
          className="shrink"
        >
          {label}
        </Core.T>
      </Core.XStack>
      <Core.T
        v="mono"
        tone={color}
        className="tabular-nums"
      >
        {size}
      </Core.T>
    </Core.Pressable>
  )
}

const DownloadCard = ({ onSelect }: SelectProps) => (
  <Core.Card className="border-2 border-primary p-8 gap-6 lg:flex-row lg:items-center">
    <Core.YStack className="w-full lg:flex-[7] gap-3">
      <Core.XStack className="items-center gap-2 flex-wrap">
        <Core.XStack className="items-center gap-1 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1">
          <Core.Icon
            name="verified"
            color="primary"
          />
          <Core.T
            v="label-sm"
            className="text-primary"
          >
            Resmi Desktop App • v2.4.1
          </Core.T>
        </Core.XStack>
        <Core.T
          v="mono"
          className="tabular-nums text-on-surface-variant"
        >
          SHA-256 Doğrulanmış
        </Core.T>
      </Core.XStack>
      <Core.T v="headline-md">Township Market Uygulaması</Core.T>
      <Core.T className="text-on-surface-variant">
        Uygulamayı bilgisayarınıza kurduğunuzda oyun verileriniz otomatik algılanır, mağaza
        paketleri ve otomasyon deposu tek tıkla köyünüze aktarılır.
      </Core.T>
      <Core.XStack className="gap-4 flex-wrap">
        <AppPerk icon="sync">Otomatik Köy Algılama</AppPerk>
        <AppPerk icon="inventory_2">Ambar & Extra Üretim Desteği</AppPerk>
        <AppPerk icon="shield">256-Bit Şifreli Aktarım</AppPerk>
      </Core.XStack>
    </Core.YStack>
    <Core.YStack className="w-full lg:flex-[5] gap-3">
      <Core.T v="label-md">İşletim sisteminizi seçip indirin:</Core.T>
      <DownloadButton
        icon="desktop_windows"
        label="Windows için İndir (.exe)"
        size="48.2 MB"
        onPress={() => onSelect('TownshipMarket-Setup-v2.4.1.exe')}
      />
      <DownloadButton
        icon="laptop_mac"
        label="macOS için İndir (.dmg)"
        size="52.6 MB"
        variant="secondary"
        onPress={() => onSelect('TownshipMarket-v2.4.1.dmg')}
      />
    </Core.YStack>
  </Core.Card>
)

export const DownloadSection = ({ sectionRef, onSelect }: RefProps & SelectProps) => (
  <Core.Section
    sectionRef={sectionRef}
    className="bg-surface-container-low"
  >
    <Core.Heading
      eyebrow="BİLGİSAYARINIZDA"
      title="Şimdi bilgisayarınıza geçin"
      subtitle="Resmi uygulama üzerinden güvenli bağlantı. Tarayıcıdan dosya seçmeden, tek tıkla köyünüzü senkronize edin."
    />
    <Warning />
    <TownshipDownloadWarning />
    <DownloadCard onSelect={onSelect} />
  </Core.Section>
)
