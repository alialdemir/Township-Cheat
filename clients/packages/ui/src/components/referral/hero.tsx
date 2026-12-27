'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function Hero() {
  return (
    <Core.View className="bg-surface-container-low border-2 border-primary rounded p-[32px] flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
      <Core.View className="flex flex-col gap-[8px] max-w-2xl shrink min-w-0">
        <Core.View className="flex w-fit items-center gap-[6px] px-[12px] py-[2px] rounded-full bg-surface border border-outline-variant flex-row">
          <Core.T
            v="label-sm"
            tone="primary"
          >
            {'Çift Taraflı Ödül Programı'}
          </Core.T>
        </Core.View>
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-lg"
          tone="on-surface"
        >
          {'Arkadaşını Davet Et, İkiniz de T-Cash & Altın Kazanın'}
        </Core.T>
        <Core.T
          v="body-lg"
          tone="on-surface-variant"
        >
          {
            "Township her cihazda tek köy açmaya izin verir. Farklı cihazlardan katılan arkadaşın giriş yaparken senin User ID'ni kullandığında sistem otomatik kontrol eder ve her iki hesaba da bonus ekler."
          }
        </Core.T>
      </Core.View>
      <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex flex-col gap-[8px] shrink-0 min-w-[260px]">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'Her Eşleşmede Kazanılan Bonus'}
        </Core.T>
        <Core.View className="flex flex-wrap items-center gap-[12px] flex-row">
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0 tabular-nums"
          >
            {'+150 T-Cash'}
          </Core.T>
          <Core.T
            v="mono"
            tone="secondary"
            className="shrink min-w-0 tabular-nums"
          >
            {'+25.000 Altın'}
          </Core.T>
          <Core.View className="flex items-center gap-[4px] flex-row shrink min-w-0">
            <Image
              src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
              alt=""
              className="w-5 h-5 object-contain shrink-0"
            />
            <Core.T
              v="mono"
              tone="primary"
            >
              {'+25 TM'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'Hem davet eden hem katılan için'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
