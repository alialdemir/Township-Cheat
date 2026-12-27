'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS,
  REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS_2,
} from './content.generated'

function RehberAciklamasiDescriptionPart19Item({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Image
            src={item.src}
            alt=""
            className="w-6 h-6 object-contain"
          />
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {item.title}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {'Maden Aracı'}
      </Core.T>
      <Core.T
        v="mono"
        tone="info"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {'Lv. 21'}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface"
        className="py-[12px] px-[16px]"
      >
        {item.description}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {'—'}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {'—'}
      </Core.T>
    </Core.View>
  )
}

function RehberAciklamasiDescriptionPart19Item2({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS_2)[number] }) {
  return (
    <Core.View className="wiki-row hover:bg-surface-container-low transition-colors">
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Image
            src={item.src}
            alt=""
            className="w-6 h-6 object-contain"
          />
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {item.title}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
        className="py-[12px] px-[16px]"
      >
        {'Dökümhane'}
      </Core.T>
      <Core.T
        v="mono"
        tone="info"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {'Lv. 21'}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface"
        className="py-[12px] px-[16px]"
      >
        {item.description}
      </Core.T>
      <Core.View className="py-[12px] px-[16px]">
        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T
            v="mono"
            tone="on-surface"
          >
            {item.step}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="mono"
        tone="on-surface"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step2}
      </Core.T>
    </Core.View>
  )
}

export function RehberAciklamasiDescriptionPart19() {
  return (
    <Core.View className="divide-y divide-outline-variant">
      {REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS.map((item) => (
        <RehberAciklamasiDescriptionPart19Item
          key={String(item.src)}
          item={item}
        />
      ))}
      {REHBER_ACIKLAMASI_DESCRIPTION_PART_19_ITEMS_2.map((item) => (
        <RehberAciklamasiDescriptionPart19Item2
          key={String(item.src)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
