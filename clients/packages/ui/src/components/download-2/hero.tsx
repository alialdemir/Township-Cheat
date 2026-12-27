'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { HeroTownshipIcinIhtiyaciniz } from './hero-township-icin-ihtiyaciniz'

export function Hero({ goTo }: { goTo: (id: string) => void }) {
  return (
    <Core.View className="max-w-7xl mx-auto px-[24px] py-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-center w-full">
      <HeroTownshipIcinIhtiyaciniz goTo={goTo} />
      <Core.View className="lg:col-span-6 shrink min-w-0">
        <Core.View className="rounded bg-surface-container-low border border-outline-variant p-[12px]">
          <Core.View className="rounded-sm overflow-hidden aspect-[16/10] bg-surface relative">
            <Image
              src="/icons/dff433f2-92a9-5f14-9b32-1a1fa1b498b6.jpg"
              alt="Township Market Desktop App ve Köy Görünümü"
              className="w-full h-full object-cover"
            />
          </Core.View>
          <Core.View className="pt-[12px] px-[4px] flex flex-wrap items-center justify-between gap-[8px] flex-row">
            <Core.T
              v="title-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Township Market Desktop v2.4.1'}
            </Core.T>
            <Core.T
              v="mono"
              tone="primary"
              className="shrink min-w-0 tabular-nums"
            >
              {'Windows 10/11 • macOS 12+'}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
