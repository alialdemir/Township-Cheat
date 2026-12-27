'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import {
  SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS,
  SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS_2,
} from './content.generated'

function SeviyeAtlamaTablosuPart18Item({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS)[number] }) {
  return (
    <tr className={item.cls}>
      <td className="py-[12px] px-[16px]">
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
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {'Maden Aracı'}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="info"
          className="tabular-nums"
        >
          {'Lv. 21'}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="body-md"
          tone="on-surface"
        >
          {item.description}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="mono"
          tone="on-surface-variant"
        >
          {'—'}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="mono"
          tone="on-surface-variant"
        >
          {'—'}
        </Core.T>
      </td>
    </tr>
  )
}

function SeviyeAtlamaTablosuPart18Item2({
  item,
}: { item: (typeof SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS_2)[number] }) {
  return (
    <tr className="wiki-row hover:bg-surface-container-low transition-colors">
      <td className="py-[12px] px-[16px]">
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
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {'Dökümhane'}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="info"
          className="tabular-nums"
        >
          {'Lv. 21'}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
        <Core.T
          v="body-md"
          tone="on-surface"
        >
          {item.description}
        </Core.T>
      </td>
      <td className="py-[12px] px-[16px]">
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
      </td>
      <td className="py-[12px] px-[16px] tabular-nums">
        <Core.T
          v="mono"
          tone="on-surface"
          className="tabular-nums"
        >
          {item.step2}
        </Core.T>
      </td>
    </tr>
  )
}

export function SeviyeAtlamaTablosuPart18() {
  return (
    <tbody className="divide-y divide-outline-variant">
      {SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS.map((item) => (
        <SeviyeAtlamaTablosuPart18Item
          key={String(item.src)}
          item={item}
        />
      ))}
      {SEVIYE_ATLAMA_TABLOSU_PART_18_ITEMS_2.map((item) => (
        <SeviyeAtlamaTablosuPart18Item2
          key={String(item.src)}
          item={item}
        />
      ))}
    </tbody>
  )
}
