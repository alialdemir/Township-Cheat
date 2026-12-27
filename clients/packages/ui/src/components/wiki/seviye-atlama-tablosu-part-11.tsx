'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS,
  SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS_2,
} from './content.generated'

function SeviyeAtlamaTablosuPart11Item({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS)[number] }) {
  return (
    <td className="py-[12px] px-[16px] align-top">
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
    </td>
  )
}

function SeviyeAtlamaTablosuPart11Item2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS_2)[number] }) {
  return (
    <td className="py-[12px] px-[16px] align-top">
      <Core.T
        v="body-md"
        tone="on-surface"
      >
        {item.description}
      </Core.T>
    </td>
  )
}

export function SeviyeAtlamaTablosuPart11() {
  return (
    <tr className="wiki-row hover:bg-surface-container-low transition-colors">
      {SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS.map((item) => (
        <SeviyeAtlamaTablosuPart11Item
          key={String(item.src)}
          item={item}
        />
      ))}
      {SEVIYE_ATLAMA_TABLOSU_PART_11_ITEMS_2.map((item) => (
        <SeviyeAtlamaTablosuPart11Item2
          key={String(item.description)}
          item={item}
        />
      ))}
    </tr>
  )
}
