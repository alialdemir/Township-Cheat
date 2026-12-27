'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { TREN_HATLARI_3_TREN_HATLARI_3_ITEMS } from './content.generated'

function TrenHatlari3TrenHatlari3Item({
  item,
}: { item: (typeof TREN_HATLARI_3_TREN_HATLARI_3_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
      <Image
        src={item.src}
        alt=""
        className="w-4 h-4"
      />
      <Core.T v="label-sm">{item.label}</Core.T>
    </Core.View>
  )
}

export function TrenHatlari3TrenHatlari3() {
  return (
    <Core.View className="bg-surface border-2 border-primary rounded p-[24px] flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Core.Icon
              name="train"
              size={20}
              color="primary"
            />
          </Core.View>
          <Core.View className="flex flex-col shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="title-lg"
              tone="on-surface"
            >
              {'Tren Hatları (3 + 2 Extra)'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'Otomatik Doldur & Gönder • 3x Hız'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="mono"
          tone="on-surface"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {'5 Hat Aktif'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          'Ambar ve arazi genişletme malzemelerini (Çivi, Çekiç, Tuğla) zaman damgası ile Pazar Ambarına biriktirir.'
        }
      </Core.T>
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] pt-[4px] flex-row">
        <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
          {TREN_HATLARI_3_TREN_HATLARI_3_ITEMS.map((item) => (
            <TrenHatlari3TrenHatlari3Item
              key={String(item.src)}
              item={item}
            />
          ))}
        </Core.View>
        <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-surface-container-low border border-primary hover:bg-surface-container shrink-0 transition-colors flex-row">
          <Image
            src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="primary"
            className="shrink min-w-0"
          >
            {'+1 Extra Hat (20 TM)'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
