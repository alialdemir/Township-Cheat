'use client'

import * as Core from '../core'
import { REHBER_ACIKLAMASI_DESCRIPTION_I_CINDEKILER_ITEMS } from './content.generated'

function RehberAciklamasiDescriptionICindekilerItem({
  item,
}: { item: (typeof REHBER_ACIKLAMASI_DESCRIPTION_I_CINDEKILER_ITEMS)[number] }) {
  return (
    <Core.Pressable className="text-left flex items-center gap-[8px] px-[8px] py-[4px] rounded hover:bg-surface hover:text-primary transition-colors flex-row">
      <Core.T
        v="mono"
        tone={item.tone}
        className={item.cls}
      >
        {item.step}
      </Core.T>
      <Core.T
        v="body-md"
        tone={item.tone2}
        className={item.cls2}
      >
        {item.description}
      </Core.T>
    </Core.Pressable>
  )
}

export function RehberAciklamasiDescriptionICindekiler({ goTo }: { goTo: (id: string) => void }) {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[12px]">
      <Core.View className="flex items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
        <Core.View className="flex items-center gap-[8px] min-w-0 flex-row shrink min-w-0">
          <Core.View className="shrink-0">
            <Core.Icon
              name="toc"
              size={20}
              color="primary"
            />
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
            className="truncate shrink min-w-0"
          >
            {'İçindekiler'}
          </Core.T>
        </Core.View>
        <Core.T
          v="mono"
          tone="on-surface-variant"
          className="shrink-0"
        >
          {'6 Bölüm'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col gap-[6px]">
        <Core.Pressable
          className="flex items-center gap-[8px] px-[8px] py-[4px] rounded hover:bg-surface hover:text-primary transition-colors flex-row"
          onPress={() => goTo('wiki-description')}
        >
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0"
          >
            {'1.'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Rehber Açıklaması & Notlar'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable
          className="flex items-center gap-[8px] px-[8px] py-[4px] rounded hover:bg-surface hover:text-primary transition-colors flex-row"
          onPress={() => goTo('wiki-ad-top')}
        >
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0"
          >
            {'2.'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Sponsorlu Alan (728×90)'}
          </Core.T>
        </Core.Pressable>
        {REHBER_ACIKLAMASI_DESCRIPTION_I_CINDEKILER_ITEMS.map((item) => (
          <RehberAciklamasiDescriptionICindekilerItem
            key={String(item.step)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
