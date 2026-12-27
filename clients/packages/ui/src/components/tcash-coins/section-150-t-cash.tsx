'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { useState } from 'react'
import { Input } from 'tamagui'
import { Section150TCashPanelTcash } from './section-150-t-cash-panel-tcash'
import { Section150TCashPanelAltin } from './section-150-t-cash-panel-altin'
import { Section150TCashPanelTmcoin } from './section-150-t-cash-panel-tmcoin'

export function Section150TCash({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-wrap items-center gap-[8px] p-[4px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Core.Pressable
            className={
              choice === 'tab-tcash'
                ? 'px-[20px] py-[8px] rounded-full bg-primary transition-colors duration-state-change shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'px-[20px] py-[8px] rounded-full bg-primary transition-colors duration-state-change shrink min-w-0'
            }
            aria-pressed={choice === 'tab-tcash'}
            onPress={() => select('tab-tcash', 'panel-tcash')}
          >
            <Core.T
              v="label-md"
              tone="on-primary"
            >
              {'T-Cash'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable
            className={
              choice === 'tab-altin'
                ? 'px-[20px] py-[8px] rounded-full hover:text-on-surface transition-colors duration-state-change shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'px-[20px] py-[8px] rounded-full hover:text-on-surface transition-colors duration-state-change shrink min-w-0'
            }
            aria-pressed={choice === 'tab-altin'}
            onPress={() => select('tab-altin', 'panel-altin')}
          >
            <Core.T
              v="label-md"
              tone="on-surface-variant"
            >
              {'Altın Paketleri'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable
            className={
              choice === 'tab-tmcoin'
                ? 'flex items-center gap-[6px] px-[20px] py-[8px] rounded-full hover:text-on-surface transition-colors duration-state-change flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center gap-[6px] px-[20px] py-[8px] rounded-full hover:text-on-surface transition-colors duration-state-change flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'tab-tmcoin'}
            onPress={() => select('tab-tmcoin', 'panel-tmcoin')}
          >
            <Image
              src="/icons/3537119a-d031-5aec-abcb-f57b5c733a12.png"
              alt=""
              className="w-4 h-4 object-contain shrink-0"
            />
            <Core.T
              v="label-md"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'Market Parası (TM)'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
        <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
          <Core.T
            v="label-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Oyun ID / Kod:'}
          </Core.T>
          <Input
            className="w-36 rounded bg-surface border border-outline-variant px-[12px] py-[6px] placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Örn: X7K9P2"
          />
        </Core.View>
      </Core.View>
      <Section150TCashPanelTcash />
      <Section150TCashPanelAltin />
      <Section150TCashPanelTmcoin />
    </Core.View>
  )
}
