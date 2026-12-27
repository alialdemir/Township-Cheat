'use client'

import * as Core from '../core'
import { HERO_TOWNSHIP_ICIN_IHTIYACINIZ_ITEMS } from './content.generated'

function HeroTownshipIcinIhtiyacinizItem({
  item,
}: { item: (typeof HERO_TOWNSHIP_ICIN_IHTIYACINIZ_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
      <Core.Icon
        name="check"
        size={20}
        color="primary"
      />
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

export function HeroTownshipIcinIhtiyaciniz({ goTo }: { goTo: (id: string) => void }) {
  return (
    <Core.View className="lg:col-span-6 flex flex-col gap-[20px] shrink min-w-0">
      <Core.View className="flex self-start items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
        <Core.T
          v="label-sm"
          tone="primary"
        >
          {'Windows & macOS Desktop App v2.4.1'}
        </Core.T>
      </Core.View>
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={1}
        v="display-lg"
        tone="on-surface"
      >
        {'Township için ihtiyacınız olan her şey!'}
      </Core.T>
      <Core.T
        v="body-lg"
        tone="on-surface-variant"
        className="max-w-prose"
      >
        {
          "Tek tıkla indirin, uygulamayı açın ve gerisini Township Market'e bırakın. Bilgisayarınızdaki oyunu otomatik tanır, mağaza paketlerinizi ve ürünlerinizi güvenle köyünüze aktarır."
        }
      </Core.T>
      <Core.View className="flex flex-col gap-[10px] pt-[4px]">
        <Core.View className="flex flex-wrap items-center gap-[12px] flex-row">
          <Core.Pressable className="flex items-center gap-[10px] rounded-full bg-primary px-[28px] py-[14px] hover:bg-primary-container transition-colors flex-row shrink min-w-0">
            <Core.Icon
              name="download"
              size={22}
              color="on-primary"
            />
            <Core.T
              v="label-lg"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Ücretsiz İndir'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable className="flex items-center gap-[6px] rounded-full bg-surface-container-low border border-outline-variant px-[20px] py-[14px] hover:bg-surface-container transition-colors flex-row shrink min-w-0">
            <Core.Icon
              name="play_circle"
              size={20}
              color="primary"
            />
            <Core.T
              v="label-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Kurulum Akışını Gör'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
        <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Windows 10/11 için otomatik algılandı (.exe • 48.2 MB)'}
          </Core.T>
          <Core.T
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'•'}
          </Core.T>
          <Core.Pressable
            className="hover:underline shrink min-w-0"
            onPress={() => goTo('masaustu-indir')}
          >
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'Diğer sistemler'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[20px] pt-[4px] flex-row">
        {HERO_TOWNSHIP_ICIN_IHTIYACINIZ_ITEMS.map((item) => (
          <HeroTownshipIcinIhtiyacinizItem
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
