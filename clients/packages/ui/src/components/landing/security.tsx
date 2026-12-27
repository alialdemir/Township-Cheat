'use client'

import * as Core from '../core'
import { SECURITY_ITEMS } from './content.generated'

function SecurityItem({ item }: { item: (typeof SECURITY_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-center gap-[12px] flex-row">
      <Core.View className="shrink-0">
        <Core.Icon
          name={item.icon}
          size={20}
          color={item.color}
        />
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.description}
      </Core.T>
    </Core.View>
  )
}

export function Security() {
  return (
    <Core.View
      className="bg-surface-container-low border-y border-outline-variant py-[32px]"
      id="guvenlik"
    >
      <Core.View className="max-w-7xl mx-auto px-[24px] flex flex-col gap-[16px] items-center w-full">
        <Core.View className="text-center flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-lg"
            tone="on-surface"
          >
            {'Güvenli ve anlaşılır bir deneyim'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Hesabınız ve köy verileriniz her aşamada güvende kalır.'}
          </Core.T>
        </Core.View>
        <Core.View className="w-full max-w-2xl bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[12px]">
          {SECURITY_ITEMS.map((item) => (
            <SecurityItem
              key={String(item.icon)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
