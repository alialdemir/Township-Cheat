'use client'

import * as Core from '../core'
import { PANEL_DEPO_PART_1_ITEMS } from './content.generated'

function PanelDepoPart1Item({ item }: { item: (typeof PANEL_DEPO_PART_1_ITEMS)[number] }) {
  return (
    <Core.T
      v="label-sm"
      tone="on-surface-variant"
      className={item.cls}
    >
      {item.label}
    </Core.T>
  )
}

export function PanelDepoPart1() {
  return (
    <Core.View className="overflow-x-auto">
      <Core.View className="w-full text-left border-collapse">
        <Core.View>
          <Core.View className="bg-surface-container-low border-b border-outline-variant">
            {PANEL_DEPO_PART_1_ITEMS.map((item) => (
              <PanelDepoPart1Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View
          className="divide-y divide-outline-variant"
          id="ambar-table-body"
        />
      </Core.View>
    </Core.View>
  )
}
