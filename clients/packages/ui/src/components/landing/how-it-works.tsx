'use client'

import * as Core from '../core'
import { HOW_IT_WORKS_ITEMS } from './content.generated'

function HowItWorksItem({ item }: { item: (typeof HOW_IT_WORKS_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex items-center justify-between flex-row">
        <Core.View className="flex items-center justify-center w-9 h-9 rounded-full bg-primary flex-row">
          <Core.T
            v="mono"
            tone="on-primary"
          >
            {item.step}
          </Core.T>
        </Core.View>
        <Core.Icon
          name={item.icon}
          size={22}
          color="on-surface-variant"
        />
      </Core.View>
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={3}
        v="title-md"
        tone="on-surface"
      >
        {item.title}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {item.description}
      </Core.T>
    </Core.View>
  )
}

export function HowItWorks() {
  return (
    <Core.View
      className="bg-surface-container-low border-y border-outline-variant py-[32px]"
      id="nasil-calisir"
    >
      <Core.View className="max-w-7xl mx-auto px-[24px] flex flex-col gap-[24px] w-full">
        <Core.View className="text-center flex flex-col items-center gap-[8px]">
          <Core.T
            v="label-sm"
            tone="primary"
            className="tracking-wider"
          >
            {'NASIL ÇALIŞIR?'}
          </Core.T>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-lg"
            tone="on-surface"
          >
            {'Üç adımda zahmetsiz başlangıç'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Önceden karmaşık ayarlar yapmanıza gerek yok. Uygulamayı indirin, tüm kontrolleri otomatik yapsın.'
            }
          </Core.T>
        </Core.View>
        <Core.View className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {HOW_IT_WORKS_ITEMS.map((item) => (
            <HowItWorksItem
              key={String(item.step)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
