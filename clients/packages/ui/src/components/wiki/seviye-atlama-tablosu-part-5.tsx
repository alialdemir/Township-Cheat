'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS,
  SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS_2,
} from './content.generated'

function SeviyeAtlamaTablosuPart5Item({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS)[number] }) {
  return (
    <Core.View className="py-[12px] px-[16px] align-top">
      <Core.View className={item.cls2}>
        <Image
          src={item.src}
          alt=""
          className={item.cls}
        />
        <Core.T
          v="mono"
          tone={item.tone}
        >
          {item.step}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}

function SeviyeAtlamaTablosuPart5Item2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS_2)[number] }) {
  return (
    <Core.T
      v="body-md"
      tone={item.tone}
      className="py-[12px] px-[16px] align-top"
    >
      {item.description}
    </Core.T>
  )
}

export function SeviyeAtlamaTablosuPart5() {
  return (
    <Core.View className="wiki-row hover:bg-surface-container-low transition-colors">
      {SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS.map((item) => (
        <SeviyeAtlamaTablosuPart5Item
          key={String(item.src)}
          item={item}
        />
      ))}
      {SEVIYE_ATLAMA_TABLOSU_PART_5_ITEMS_2.map((item) => (
        <SeviyeAtlamaTablosuPart5Item2
          key={String(item.description)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
