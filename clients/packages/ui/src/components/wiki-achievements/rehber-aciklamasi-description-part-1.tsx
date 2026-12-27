'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { REHBER_ACIKLAMASI_DESCRIPTION_PART_1_ITEMS } from './content.generated'

function RehberAciklamasiDescriptionPart1Item({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_1_ITEMS)[number] }) {
  return (
    <Core.Pressable className={item.cls}>
      <Core.T
        v="label-sm"
        tone={item.tone}
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function RehberAciklamasiDescriptionPart1() {
  return (
    <Core.View className="flex flex-wrap items-center justify-between gap-[16px] border-b border-outline-variant pb-[12px] flex-row">
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Pressable className="wiki-tab-btn flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface transition-colors flex-row shrink min-w-0">
          <Image
            src="/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg"
            alt=""
            className="w-4 h-4 shrink-0"
          />
          <Core.T
            v="label-md"
            className="shrink min-w-0"
          >
            {'Seviye Rehberi (Level Up)'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="wiki-tab-btn flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="cottage"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Evler & Nüfus (Houses)'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="wiki-tab-btn flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="precision_manufacturing"
            size={20}
            color="secondary"
          />
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Fabrikalar & Ürünler'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="wiki-tab-btn flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Image
            src="/icons/62267a18-ec1b-54b9-9f6d-873ec7498dc3.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Maden & Dökümhane'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="wiki-tab-btn flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Image
            src="/icons/7ea211a2-bfb5-584d-9a51-2a8ee3b0ba19.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Tarım & Ekinler'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="wiki-tab-btn flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="emoji_events"
            size={20}
            color="secondary"
          />
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Başarımlar (Achievements)'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="flex items-center gap-[6px] flex-wrap flex-row shrink min-w-0">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="mr-[4px] shrink min-w-0"
        >
          {'Seviye:'}
        </Core.T>
        {REHBER_ACIKLAMASI_DESCRIPTION_PART_1_ITEMS.map((item) => (
          <RehberAciklamasiDescriptionPart1Item
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
