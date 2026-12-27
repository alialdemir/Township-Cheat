'use client'

import * as Core from '../core'
import { Input } from 'tamagui'

export function Hero() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-start justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[6px] max-w-2xl shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.Pressable className="hover:text-primary shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface-variant"
              >
                {'Ana Sayfa'}
              </Core.T>
            </Core.Pressable>
            <Core.T
              v="label-md"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'/'}
            </Core.T>
            <Core.T
              v="label-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Township Wiki'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-lg"
            tone="on-surface"
            className="text-balance"
          >
            {'Township Wiki — Seviye, Yapı ve Üretim Rehberi'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
            className="text-pretty"
          >
            {
              'Hangi seviyede hangi fabrika, ev, ürün veya özel yapı açılır? İnşaat maliyetleri, XP gereksinimleri ve üretim sürelerini tek rehberden inceleyin.'
            }
          </Core.T>
        </Core.View>
        <Core.View className="w-full md:w-80 flex flex-col gap-[6px]">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Wiki İçinde Ara'}
          </Core.T>
          <Core.View className="relative flex items-center flex-row">
            <Core.View className="absolute left-[12px] pointer-events-none">
              <Core.Icon
                name="search"
                size={20}
                color="on-surface-variant"
              />
            </Core.View>
            <Input
              className="w-full rounded-full bg-surface-container-low border border-outline-variant pl-[36px] pr-[16px] py-[8px] placeholder:text-on-surface-variant focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="Örn: Fırın, Villa, Lv.15, Bakır..."
            />
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
