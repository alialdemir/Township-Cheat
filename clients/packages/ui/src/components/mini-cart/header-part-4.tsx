'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { HEADER_PART_4_ITEMS } from './content.generated'

function HeaderPart4Item({ item }: { item: (typeof HEADER_PART_4_ITEMS)[number] }) {
  return (
    <Core.Pressable className={item.cls}>
      <Core.Icon
        name={item.icon}
        size={20}
        color={item.color}
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
    </Core.Pressable>
  )
}

export function HeaderPart4() {
  return (
    <Core.View className="border-t border-outline-variant bg-surface">
      <Core.View className="max-w-7xl mx-auto px-[24px] py-[6px] flex items-center justify-between gap-[16px] overflow-x-auto w-full flex-row">
        <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
          <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 flex-row">
            <Core.Icon
              name="home"
              size={20}
              color="inverse-on-surface"
            />
            <Core.T
              v="label-sm"
              className="shrink min-w-0"
              color="inverse-on-surface"
            >
              {'Ana Sayfa'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row">
            <Image
              src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
              alt=""
              className="w-4 h-4 shrink-0"
            />
            <Core.T
              v="label-sm"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'T-Cash'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row">
            <Image
              src="/icons/9fc02f16-6d1a-5826-adfc-0883f019b468.svg"
              alt=""
              className="w-4 h-4 shrink-0"
            />
            <Core.T
              v="label-sm"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Altın'}
            </Core.T>
          </Core.Pressable>
          {HEADER_PART_4_ITEMS.map((item) => (
            <HeaderPart4Item
              key={String(item.icon)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
