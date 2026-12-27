'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS,
  SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS_2,
} from './content.generated'

function SeviyeAtlamaTablosuPart19Item({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-md"
      tone="on-surface"
      className="py-[12px] px-[16px]"
    >
      {item.label}
    </Core.T>
  )
}

function SeviyeAtlamaTablosuPart19Item2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS_2)[number] }) {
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
        v="mono"
        tone="info"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step}
      </Core.T>
      <Core.T
        v="mono"
        tone={item.tone}
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step2}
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
            {item.step3}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="mono"
        tone="secondary"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step4}
      </Core.T>
      <Core.T
        v="mono"
        tone="on-surface"
        className="py-[12px] px-[16px] tabular-nums"
      >
        {item.step5}
      </Core.T>
    </Core.View>
  )
}

export function SeviyeAtlamaTablosuPart19() {
  return (
    <Core.View className="overflow-x-auto border border-outline-variant rounded bg-surface">
      <Core.View className="w-full text-left border-collapse">
        <Core.View>
          <Core.View className="bg-surface-container-low border-b border-outline-variant">
            {SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS.map((item) => (
              <SeviyeAtlamaTablosuPart19Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View className="divide-y divide-outline-variant">
          {SEVIYE_ATLAMA_TABLOSU_PART_19_ITEMS_2.map((item) => (
            <SeviyeAtlamaTablosuPart19Item2
              key={String(item.src)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
