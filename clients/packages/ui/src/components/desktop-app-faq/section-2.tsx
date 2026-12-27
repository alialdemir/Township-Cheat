'use client'

import * as Core from '../core'
import { useState } from 'react'
import { SECTION_2_ITEMS } from './content.generated'
import { Rich } from './rich'

function Section2Item({ item }: { item: (typeof SECTION_2_ITEMS)[number] }) {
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

export function Section2() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded divide-y divide-outline-variant">
      {SECTION_2_ITEMS.map((item) => (
        <Section2Item
          key={String(item.title)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
