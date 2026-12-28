'use client'

import * as Core from '../../core'
import { TOWNSHIP_MARKET_AMBARI_PART_1_ITEMS } from './content.generated'

function TownshipMarketAmbariPart1Item({
  item,
}: { item: (typeof TOWNSHIP_MARKET_AMBARI_PART_1_ITEMS)[number] }) {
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

export function TownshipMarketAmbariPart1() {
  return (
    <Core.View className="overflow-x-auto">
      <Core.View className="w-full text-left border-collapse">
        <Core.View>
          <Core.View className="bg-surface-container-low border-b border-outline-variant">
            {TOWNSHIP_MARKET_AMBARI_PART_1_ITEMS.map((item) => (
              <TownshipMarketAmbariPart1Item
                key={String(item.label)}
                item={item}
              />
            ))}
          </Core.View>
        </Core.View>
        <Core.View
          className="divide-y divide-outline-variant"
          id="barn-table-body"
        />
      </Core.View>
    </Core.View>
  )
}
