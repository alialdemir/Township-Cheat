'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { HEADER_ITEMS } from './content.generated'
import { Input } from 'tamagui'
import { HeaderVillagePopoverBtn } from './header-village-popover-btn'
import { HeaderVillagePopover } from './header-village-popover'

function HeaderItem({ item }: { item: (typeof HEADER_ITEMS)[number] }) {
  return (
    <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container shrink-0 flex-row">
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

export function Header() {
  return (
    <Core.View className="bg-surface border-b-2 border-on-surface sticky top-[0px] z-30">
      <Core.View className="max-w-7xl mx-auto px-[24px] py-[10px] flex items-center justify-between gap-[16px] w-full flex-row">
        <Core.Pressable className="flex items-center gap-[8px] shrink-0 flex-row">
          <Image
            src="/icons/c04eb410-c775-50c0-807a-ed941619a48a.png"
            alt="Township Market"
            className="w-9 h-9 object-contain shrink-0"
          />
          <Core.T
            v="title-lg"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Township Market'}
          </Core.T>
        </Core.Pressable>
        <Core.View className="flex-1 max-w-sm hidden md:block">
          <Core.View className="block">
            <Core.T
              v="label-md"
              className="sr-only"
            >
              {'Ürün Ara'}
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
                className="w-full rounded-full bg-surface-container-low border border-outline-variant pl-[36px] pr-[14px] py-[6px] placeholder:text-on-surface-variant focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="T-Cash, Altın veya İtem ara..."
              />
            </Core.View>
          </Core.View>
        </Core.View>
        <Core.View className="flex items-center gap-[10px] shrink-0 relative flex-row">
          <HeaderVillagePopoverBtn />
          <HeaderVillagePopover />
          <Core.Pressable className="flex items-center justify-center gap-[8px] rounded-full bg-primary px-[16px] py-[6px] hover:bg-primary-container transition-colors flex-row shrink min-w-0">
            <Core.Icon
              name="shopping_cart"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-md"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Sepetim'}
            </Core.T>
            <Core.View className="flex items-center justify-center min-w-[20px] h-5 px-[6px] rounded-full bg-tertiary flex-row shrink min-w-0">
              <Core.T
                v="mono"
                tone="on-tertiary"
                className="shrink min-w-0 tabular-nums"
              >
                {'2'}
              </Core.T>
            </Core.View>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.View className="border-t border-outline-variant bg-surface">
        <Core.View className="max-w-7xl mx-auto px-[24px] py-[6px] flex items-center justify-between gap-[16px] overflow-x-auto w-full flex-row">
          <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
            <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-inverse-surface text-inverse-on-surface shrink-0 flex-row">
              <Core.Icon
                name="home"
                size={20}
                color="on-surface"
              />
              <Core.T
                v="label-sm"
                className="shrink min-w-0"
              >
                {'Ana Sayfa'}
              </Core.T>
            </Core.Pressable>
            {HEADER_ITEMS.map((item) => (
              <HeaderItem
                key={String(item.icon)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
