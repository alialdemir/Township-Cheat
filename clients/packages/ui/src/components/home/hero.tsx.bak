'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function Hero() {
  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-4 gap-[16px] items-stretch">
      <Core.View className="lg:col-span-2 bg-surface-container-low border border-outline-variant rounded p-[32px] flex flex-col justify-between gap-[24px] shrink min-w-0">
        <Core.View className="flex flex-col gap-[16px]">
          <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
            <Core.View className="flex items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-tertiary flex-row shrink min-w-0">
              <Core.T
                v="label-sm"
                tone="on-tertiary"
                className="shrink min-w-0"
              >
                {'REGATTA SEZON FIRSATI'}
              </Core.T>
            </Core.View>
            <Core.View className="flex items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-secondary flex-row shrink min-w-0">
              <Core.T
                v="label-sm"
                tone="on-secondary"
                className="shrink min-w-0"
              >
                {'5.0 / 5 Müşteri Puanı'}
              </Core.T>
            </Core.View>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="display-lg"
            tone="on-surface"
            className="text-balance"
          >
            {'Township Kasabanı Anında Büyüt.'}
          </Core.T>
          <Core.T
            v="body-lg"
            tone="on-surface-variant"
            className="text-pretty max-w-prose"
          >
            {
              'T-Cash, Altın Sikke ve Ambar/Arazi genişletme malzemelerini Kopazar güvencesiyle 7/24 anında teslim al.'
            }
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
          <Core.Pressable className="flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[12px] transition-colors duration-state-change ease-state-change hover:bg-primary-container flex-row shrink min-w-0">
            <Core.T
              v="label-lg"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'T-Cash & Altın Al'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable className="flex items-center justify-center gap-[8px] rounded-full bg-surface border border-outline-variant px-[24px] py-[12px] transition-colors duration-state-change ease-state-change hover:bg-surface-container flex-row shrink min-w-0">
            <Core.T
              v="label-lg"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'İtem Pazarına Git'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.Pressable className="flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] transition-colors duration-state-change hover:bg-surface-container-low shrink min-w-0">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center flex-row">
          <Image
            src="/icons/dff433f2-92a9-5f14-9b32-1a1fa1b498b6.jpg"
            alt="Township T-Cash Paketi"
            className="w-full h-full object-cover"
          />
          <Core.T
            v="label-sm"
            tone="on-tertiary"
            className="absolute top-[10px] left-[10px] px-[10px] py-[2px] rounded-full bg-tertiary shrink min-w-0"
          >
            {'%20 Bonus'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-lg"
            tone="on-surface"
          >
            {'T-Cash'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {"79,00 TL'den başlayan paketler"}
          </Core.T>
        </Core.View>
      </Core.Pressable>
      <Core.Pressable className="flex flex-col justify-between bg-surface border border-outline-variant rounded p-[16px] gap-[12px] transition-colors duration-state-change hover:bg-surface-container-low shrink min-w-0">
        <Core.View className="w-full aspect-square bg-surface-container-low rounded-sm overflow-hidden relative flex items-center justify-center flex-row">
          <Image
            src="/icons/8b92b0fe-1478-55f5-b9ed-87607f7a9a7a.png"
            alt="Township Altın Sikke Sandığı"
            className="w-full h-full object-cover"
          />
          <Core.T
            v="label-sm"
            tone="on-secondary"
            className="absolute top-[10px] left-[10px] px-[10px] py-[2px] rounded-full bg-secondary shrink min-w-0"
          >
            {'Çok Satan'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-lg"
            tone="on-surface"
          >
            {'Altın Sikke Paketleri'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Fabrika ve inşaatlar için anında altın'}
          </Core.T>
        </Core.View>
      </Core.Pressable>
    </Core.View>
  )
}
