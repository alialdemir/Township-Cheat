'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { useState } from 'react'

export function Hero({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.Pressable className="hover:text-primary shrink min-w-0">
              <Core.T
                v="label-md"
                tone="on-surface-variant"
              >
                {'Otomasyon Paneli'}
              </Core.T>
            </Core.Pressable>
            <Core.T
              v="label-md"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'/'}
            </Core.T>
            <Core.T
              v="label-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Fabrikalar (Toplu Yönetim)'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-lg"
            tone="on-surface"
          >
            {'Fabrikalar Toplu Üretim Panosu'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-wrap items-center gap-[10px] flex-row shrink min-w-0">
          <Core.View className="flex items-center p-[4px] rounded-full bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
            <Core.View className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface flex-row shrink min-w-0">
              <Core.Icon
                name="grid_view"
                size={20}
                color="on-surface"
              />
              <Core.T
                v="label-sm"
                className="shrink min-w-0"
              >
                {'Kart Görünümü'}
              </Core.T>
            </Core.View>
            <Core.Pressable className="flex items-center gap-[6px] px-[12px] py-[6px] rounded-full hover:text-on-surface flex-row shrink min-w-0">
              <Core.Icon
                name="table_rows"
                size={20}
                color="on-surface-variant"
              />
              <Core.T
                v="label-sm"
                tone="on-surface-variant"
                className="shrink min-w-0"
              >
                {'Tablo Görünümü'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
          <Core.Pressable
            className={
              choice === 'batch-start-btn'
                ? 'flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-primary hover:bg-primary-container flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center gap-[8px] px-[16px] py-[8px] rounded-full bg-primary hover:bg-primary-container flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'batch-start-btn'}
            onPress={() => select('batch-start-btn', 'batch-start-btn')}
          >
            <Core.Icon
              name="play_arrow"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-md"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Tüm Aktif Kuyrukları Başlat'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[8px] border-b border-outline-variant pb-[12px] flex-row">
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Core.Icon
            name="dashboard"
            size={20}
            color="on-surface"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Genel Bakış & Ambar'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-inverse-surface text-inverse-on-surface flex-row shrink min-w-0">
          <Image
            src="/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            className="shrink min-w-0"
          >
            {'Fabrikalar (10)'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Image
            src="/icons/09690d0d-7904-5c16-903f-035f66a8a82b.png"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Tarım & Hasat'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable className="flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface-container-low border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0">
          <Image
            src="/icons/9d8b2d06-8f02-5a21-831d-e009e878c68b.svg"
            alt=""
            className="w-4 h-4 object-contain shrink-0"
          />
          <Core.T
            v="label-sm"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Taşıtlar & Lojistik'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
