'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { HERO_TOWNSHIP_T_CASH_ITEMS } from './content.generated'

function HeroTownshipTCashItem({ item }: { item: (typeof HERO_TOWNSHIP_T_CASH_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-sm"
      tone="on-surface"
      className="px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
    >
      {item.label}
    </Core.T>
  )
}

export function HeroTownshipTCash() {
  return (
    <Core.View className="lg:col-span-3 flex flex-col sm:flex-row items-start sm:items-center gap-[16px] shrink min-w-0">
      <Core.View className="w-24 h-24 rounded bg-surface border border-outline-variant overflow-hidden shrink-0">
        <Image
          src="/icons/dff433f2-92a9-5f14-9b32-1a1fa1b498b6.jpg"
          alt="Township T-Cash"
          className="w-full h-full object-cover"
        />
      </Core.View>
      <Core.View className="flex flex-col gap-[8px] shrink min-w-0">
        <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-lg"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Township T-Cash & Altın Paketleri'}
          </Core.T>
          <Core.View className="flex items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="primary"
              className="shrink min-w-0"
            >
              {'Tüm Paketler Stokta'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="max-w-prose"
        >
          {
            'Township hesabınıza 7/24 anında T-Cash ve Altın Sikke yükleyin. Doğrudan mağaza garantisiyle komisyonsuz alışveriş.'
          }
        </Core.T>
        <Core.View className="flex flex-wrap items-center gap-[8px] pt-[4px] flex-row">
          {HERO_TOWNSHIP_T_CASH_ITEMS.map((item) => (
            <HeroTownshipTCashItem
              key={String(item.label)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
