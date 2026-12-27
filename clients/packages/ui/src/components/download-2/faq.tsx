'use client'

import * as Core from '../core'
import { useState } from 'react'
import { FAQ_ITEMS } from './content.generated'
import { Rich } from './rich'

function FaqItem({ item }: { item: (typeof FAQ_ITEMS)[number] }) {
  const [open, setOpen] = useState(item.open)
  return (
    <Core.View>
      <Core.Pressable
        className="w-full px-[20px] py-[16px] flex items-center justify-between gap-[12px] text-left flex-row"
        aria-expanded={open}
        onPress={() => setOpen(!open)}
      >
        <Core.T
          v="title-md"
          tone="on-surface"
        >
          {item.title}
        </Core.T>
        <Core.Icon
          name={open ? 'remove' : 'add'}
          size={20}
          color="on-surface-variant"
        />
      </Core.Pressable>
      {open && (
        <Core.View className="px-[20px] pb-[16px]">
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            <Rich value={item.description} />
          </Core.T>
        </Core.View>
      )}
    </Core.View>
  )
}

export function Faq() {
  return (
    <Core.View
      className="py-[32px]"
      id="sss"
    >
      <Core.View className="max-w-4xl mx-auto px-[24px] flex flex-col gap-[16px] w-full">
        <Core.View className="text-center flex flex-col gap-[4px]">
          <Core.T
            v="label-sm"
            tone="primary"
            className="tracking-wider"
          >
            {'YARDIM'}
          </Core.T>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-lg"
            tone="on-surface"
          >
            {'Sıkça sorulan sorular'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Aklınıza takılan soruların kısa ve net yanıtlarını burada bulabilirsiniz.'}
          </Core.T>
        </Core.View>
        <Core.View className="bg-surface border border-outline-variant rounded divide-y divide-outline-variant">
          {FAQ_ITEMS.map((item) => (
            <FaqItem
              key={String(item.title)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
