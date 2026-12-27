'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { REHBER_ACIKLAMASI_DESCRIPTION_PART_8_ITEMS } from './content.generated'

function RehberAciklamasiDescriptionPart8Item({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_PART_8_ITEMS)[number] }) {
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

export function RehberAciklamasiDescriptionPart8() {
  return (
    <Core.View className="wiki-row hover:bg-surface-container-low transition-colors">
      <Core.View className="py-[12px] px-[16px] align-top">
        <Core.View className="flex items-center gap-[6px] flex-row">
          <Image
            src="/icons/7012e0fe-ce70-5fc6-a98f-e9c33d8694f0.svg"
            alt=""
            className="w-4 h-4 shrink-0"
          />
          <Core.T
            v="mono"
            tone="info"
          >
            {'Lv. 7'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="py-[12px] px-[16px] align-top">
        <Core.View className="flex flex-col gap-[4px]">
          <Core.View className="flex items-center gap-[4px] flex-row">
            <Image
              src="/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg"
              alt=""
              className="w-4 h-4 shrink-0"
            />
            <Core.T
              v="mono"
              tone="on-surface"
            >
              {'340 XP'}
            </Core.T>
          </Core.View>
          <Core.T
            v="label-sm"
            tone="secondary"
            className="px-[8px] py-[2px] rounded-full bg-surface-container border border-outline-variant w-fit"
          >
            {'Sandık XP: 170'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="py-[12px] px-[16px] align-top">
        <Core.View className="flex items-center gap-[4px] flex-row">
          <Image
            src="/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg"
            alt=""
            className="w-3.5 h-3.5"
          />
          <Core.T
            v="mono"
            tone="secondary"
          >
            {'+240 Altın'}
          </Core.T>
        </Core.View>
      </Core.View>
      {REHBER_ACIKLAMASI_DESCRIPTION_PART_8_ITEMS.map((item) => (
        <RehberAciklamasiDescriptionPart8Item
          key={String(item.description)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
