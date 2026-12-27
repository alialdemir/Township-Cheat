'use client'

import * as Core from '../core'
import { useState } from 'react'
import { Linking } from 'react-native'
import { STATE_MISSING_ITEMS } from './content.generated'
import { StateMissingBilgisayarinizdaTownshipKurulu } from './state-missing-bilgisayarinizda-township-kurulu'

function StateMissingItem({ item }: { item: (typeof STATE_MISSING_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[12px] flex flex-col gap-[6px] shrink min-w-0">
      <Core.View className="flex items-center justify-center w-6 h-6 rounded-full bg-primary flex-row">
        <Core.T
          v="mono"
          tone="on-primary"
        >
          {item.step}
        </Core.T>
      </Core.View>
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
      <Core.T
        v="label-sm"
        tone="on-surface-variant"
      >
        {item.label2}
      </Core.T>
    </Core.View>
  )
}

export function StateMissing({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View
      className="w-full max-w-2xl bg-surface border border-outline-variant rounded p-[32px] flex flex-col gap-[20px]"
      id="state-missing"
    >
      <StateMissingBilgisayarinizdaTownshipKurulu />
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[12px]">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-md"
          tone="on-surface"
        >
          {'Kurulum Adımları'}
        </Core.T>
        <Core.View className="grid grid-cols-1 md:grid-cols-3 gap-[12px]">
          {STATE_MISSING_ITEMS.map((item) => (
            <StateMissingItem
              key={String(item.step)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[12px] flex-row">
        <Core.Pressable
          className={
            choice === 'recheck-btn'
              ? 'flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[12px] hover:bg-primary-container transition-colors flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
              : 'flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[12px] hover:bg-primary-container transition-colors flex-row shrink min-w-0'
          }
          aria-pressed={choice === 'recheck-btn'}
          onPress={() => select('recheck-btn', 'state-checking')}
        >
          <Core.Icon
            name="refresh"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-md"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Tekrar Kontrol Et'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable
          className="flex items-center justify-center gap-[8px] rounded-full bg-surface-container-low border border-primary px-[20px] py-[12px] hover:bg-primary hover:text-on-primary transition-colors flex-row shrink min-w-0"
          onPress={() => Linking.openURL('https://playrix.com/games/township')}
        >
          <Core.Icon
            name="open_in_new"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-md"
            tone="primary"
            className="shrink min-w-0"
          >
            {'Resmî Township İndir (playrix.com)'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <Core.View className="pt-[16px] border-t border-outline-variant flex flex-wrap items-center justify-between gap-[12px] flex-row">
        <Core.Pressable className="flex items-center gap-[6px] hover:underline flex-row shrink min-w-0">
          <Core.Icon
            name="smartphone"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-md"
            tone="primary"
            className="shrink min-w-0"
          >
            {'Mobil Köyümü Nasıl Kullanırım?'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] hover:text-primary hover:underline flex-row shrink min-w-0">
          <Core.Icon
            name="help"
            size={20}
            color="on-surface-variant"
          />
          <Core.T
            v="label-md"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'Sıkça Sorulan Sorular (SSS)'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
