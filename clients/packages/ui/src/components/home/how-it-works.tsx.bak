'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { HOW_IT_WORKS_ITEMS } from './content.generated'

function HowItWorksItem({ item }: { item: (typeof HOW_IT_WORKS_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-start gap-[12px] flex-row shrink min-w-0">
      <Core.View className={item.cls}>
        <Core.Icon
          name={item.icon}
          size={22}
          color={item.color}
        />
      </Core.View>
      <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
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
    </Core.View>
  )
}

export function HowItWorks() {
  return (
    <Core.View
      className="bg-surface-container-low border border-outline-variant rounded p-[24px]"
      id="nasil-calisir"
    >
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={2}
        className="sr-only"
      >
        {'Mağaza Güvenceleri'}
      </Core.T>
      <Core.View className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        <Core.View className="flex items-start gap-[12px] flex-row shrink min-w-0">
          <Core.View className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant shrink-0 flex-row">
            <Image
              src="/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg"
              alt=""
              className="w-5 h-5 object-contain"
            />
          </Core.View>
          <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={3}
              v="title-md"
              tone="on-surface"
            >
              {'7/24 Anında Teslimat'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              {'Siparişiniz onaylandığı anda oyun içi davet kodunuzla teslim edilir.'}
            </Core.T>
          </Core.View>
        </Core.View>
        {HOW_IT_WORKS_ITEMS.map((item) => (
          <HowItWorksItem
            key={String(item.icon)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
