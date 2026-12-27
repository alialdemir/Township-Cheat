'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { useState } from 'react'
import {
  SECTION_3_ITEMS,
  SECTION_3_ITEMS_2,
  SECTION_3_ITEMS_3,
  SECTION_3_ITEMS_4,
} from './content.generated'
import { Rich } from './rich'
import { Section3Part1 } from './section-3-part-1'
import { Section3Part2 } from './section-3-part-2'

function Section3Item({ item }: { item: (typeof SECTION_3_ITEMS)[number] }) {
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

function Section3Item2({ item }: { item: (typeof SECTION_3_ITEMS_2)[number] }) {
  return (
    <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[10px] py-[4px] flex items-center gap-[6px] flex-row">
      <Image
        src={item.src}
        alt=""
        className="w-5 h-5 object-contain shrink-0"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

function Section3Item3({ item }: { item: (typeof SECTION_3_ITEMS_3)[number] }) {
  return (
    <Core.View className={item.cls}>
      <Core.View className="px-[16px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center gap-[10px] flex-row">
          <Core.View className="w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Image
              src={item.src}
              alt={item.alt}
              className="w-6 h-6 object-contain"
            />
          </Core.View>
          <Core.T
            v="title-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {item.title}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center gap-[6px] px-[10px] py-[2px] rounded-full bg-surface-container-low border border-primary flex-row">
          <Core.View className="w-1.5 h-1.5 rounded-full bg-primary" />
          <Core.T
            v="label-sm"
            tone="primary"
          >
            {'Çalışıyor'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="px-[12px] py-[12px] whitespace-nowrap"
      >
        {item.label}
      </Core.T>
      <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
        <Core.View className="flex items-center px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
          <Core.T
            v="mono"
            tone="secondary"
          >
            {item.step}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="px-[12px] py-[12px]">
        <Core.View className="flex items-center gap-[6px] overflow-x-auto pb-[2px] max-w-[320px] flex-row">
          <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[10px] py-[4px] flex items-center gap-[6px] flex-row">
            <Image
              src={item.src2}
              alt=""
              className="w-5 h-5 object-contain shrink-0"
            />
            <Core.T
              v="label-sm"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {item.label2}
            </Core.T>
          </Core.View>
          <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[10px] py-[4px] flex items-center gap-[6px] flex-row">
            <Image
              src={item.src3}
              alt=""
              className="w-5 h-5 object-contain shrink-0"
            />
            <Core.T
              v="label-sm"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {item.label3}
            </Core.T>
          </Core.View>
          <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[10px] py-[4px] flex items-center gap-[6px] flex-row">
            <Image
              src={item.src4}
              alt=""
              className="w-5 h-5 object-contain shrink-0"
            />
            <Core.T
              v="label-sm"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {item.label4}
            </Core.T>
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="px-[12px] py-[12px] whitespace-nowrap"
      >
        {item.label5}
      </Core.T>
      <Core.T
        v="mono"
        tone="secondary"
        className="px-[12px] py-[12px] whitespace-nowrap tabular-nums"
      >
        {item.step2}
      </Core.T>
      <Core.T className="px-[16px] py-[12px] whitespace-nowrap text-right">
        <Rich value={[{ t: 'Detay & Kuyruk', href: '/automation-factory-detail' }]} />
      </Core.T>
    </Core.View>
  )
}

function Section3Item4({ item }: { item: (typeof SECTION_3_ITEMS_4)[number] }) {
  return (
    <Core.View className="shrink-0 bg-surface-container-low border border-outline-variant rounded-full px-[10px] py-[4px] flex items-center gap-[6px] flex-row">
      <Image
        src={item.src}
        alt=""
        className="w-5 h-5 object-contain shrink-0"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
        className="shrink min-w-0"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

export function Section3({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="bg-surface border border-outline-variant rounded overflow-hidden">
      <Core.View className="overflow-x-auto">
        <Core.View className="w-full text-left border-collapse">
          <Core.View>
            <Core.View className="bg-surface-container-low border-b border-outline-variant">
              {SECTION_3_ITEMS.map((item) => (
                <Section3Item
                  key={String(item.label)}
                  item={item}
                />
              ))}
            </Core.View>
          </Core.View>
          <Core.View className="divide-y divide-outline-variant">
            <Core.View className="bg-surface hover:bg-surface-container-low/60 transition-colors">
              <Core.View className="px-[16px] py-[12px] whitespace-nowrap">
                <Core.View className="flex items-center gap-[10px] flex-row">
                  <Core.View className="w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
                    <Image
                      src="/icons/3a24aaec-4ced-510a-abb7-e0041632d8be.png"
                      alt="Ekmek Fabrikası"
                      className="w-6 h-6 object-contain"
                    />
                  </Core.View>
                  <Core.T
                    v="title-md"
                    tone="on-surface"
                    className="shrink min-w-0"
                  >
                    {'Ekmek Fabrikası'}
                  </Core.T>
                </Core.View>
              </Core.View>
              <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
                <Core.View className="flex items-center gap-[6px] px-[10px] py-[2px] rounded-full bg-surface-container-low border border-primary flex-row">
                  <Core.View className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <Core.T
                    v="label-sm"
                    tone="primary"
                  >
                    {'Çalışıyor'}
                  </Core.T>
                </Core.View>
              </Core.View>
              <Core.T
                v="label-sm"
                tone="on-surface"
                className="px-[12px] py-[12px] whitespace-nowrap"
              >
                {'5 Extra Fabrika'}
              </Core.T>
              <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
                <Core.View className="flex items-center px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
                  <Core.T
                    v="mono"
                    tone="secondary"
                  >
                    {'3x Hız'}
                  </Core.T>
                </Core.View>
              </Core.View>
              <Core.View className="px-[12px] py-[12px]">
                <Core.View className="flex items-center gap-[6px] overflow-x-auto pb-[2px] max-w-[320px] flex-row">
                  {SECTION_3_ITEMS_2.map((item) => (
                    <Section3Item2
                      key={String(item.src)}
                      item={item}
                    />
                  ))}
                </Core.View>
              </Core.View>
              <Core.T
                v="label-sm"
                tone="on-surface"
                className="px-[12px] py-[12px] whitespace-nowrap"
              >
                {'Karışık Üret'}
              </Core.T>
              <Core.T
                v="mono"
                tone="secondary"
                className="px-[12px] py-[12px] whitespace-nowrap tabular-nums"
              >
                {'12 dk'}
              </Core.T>
              <Core.T className="px-[16px] py-[12px] whitespace-nowrap text-right">
                <Rich value={[{ t: 'Detay & Kuyruk', href: '/automation-factory-detail' }]} />
              </Core.T>
            </Core.View>
            {SECTION_3_ITEMS_3.map((item) => (
              <Section3Item3
                key={String(item.src)}
                item={item}
              />
            ))}
            <Section3Part1 />
            <Core.View className="bg-surface hover:bg-surface-container-low/60 transition-colors">
              <Core.View className="px-[16px] py-[12px] whitespace-nowrap">
                <Core.View className="flex items-center gap-[10px] flex-row">
                  <Core.View className="w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
                    <Image
                      src="/icons/e375daa7-3a09-556a-a0c1-2195c3a8b839.png"
                      alt="Ayakkabı Fabrikası"
                      className="w-6 h-6 object-contain"
                    />
                  </Core.View>
                  <Core.T
                    v="title-md"
                    tone="on-surface"
                    className="shrink min-w-0"
                  >
                    {'Ayakkabı Fabrikası'}
                  </Core.T>
                </Core.View>
              </Core.View>
              <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
                <Core.View className="flex items-center gap-[6px] px-[10px] py-[2px] rounded-full bg-surface-container-low border border-primary flex-row">
                  <Core.View className="w-1.5 h-1.5 rounded-full bg-primary" />
                  <Core.T
                    v="label-sm"
                    tone="primary"
                  >
                    {'Çalışıyor'}
                  </Core.T>
                </Core.View>
              </Core.View>
              <Core.T
                v="label-sm"
                tone="on-surface"
                className="px-[12px] py-[12px] whitespace-nowrap"
              >
                {'2 Extra Fabrika'}
              </Core.T>
              <Core.View className="px-[12px] py-[12px] whitespace-nowrap">
                <Core.View className="flex items-center px-[10px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant flex-row">
                  <Core.T
                    v="mono"
                    tone="secondary"
                  >
                    {'2x Hız'}
                  </Core.T>
                </Core.View>
              </Core.View>
              <Core.View className="px-[12px] py-[12px]">
                <Core.View className="flex items-center gap-[6px] overflow-x-auto pb-[2px] max-w-[320px] flex-row">
                  {SECTION_3_ITEMS_4.map((item) => (
                    <Section3Item4
                      key={String(item.label)}
                      item={item}
                    />
                  ))}
                </Core.View>
              </Core.View>
              <Core.T
                v="label-sm"
                tone="on-surface"
                className="px-[12px] py-[12px] whitespace-nowrap"
              >
                {'Karışık Üret'}
              </Core.T>
              <Core.T
                v="mono"
                tone="secondary"
                className="px-[12px] py-[12px] whitespace-nowrap tabular-nums"
              >
                {'24 dk'}
              </Core.T>
              <Core.T className="px-[16px] py-[12px] whitespace-nowrap text-right">
                <Rich value={[{ t: 'Detay & Kuyruk', href: '/automation-factory-detail' }]} />
              </Core.T>
            </Core.View>
            <Section3Part2 />
          </Core.View>
        </Core.View>
      </Core.View>
      <Core.View className="bg-surface-container-low border-t border-outline-variant px-[16px] py-[10px] flex flex-wrap items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex flex-wrap items-center gap-[12px] flex-row shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
            className="shrink min-w-0 tabular-nums"
          >
            {'1–4 / 10 fabrika'}
          </Core.T>
          <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
            <Core.T
              v="label-sm"
              tone="on-surface-variant"
              className="shrink min-w-0"
            >
              {'Göster:'}
            </Core.T>
            <Core.View />
          </Core.View>
        </Core.View>
        <Core.View className="flex items-center gap-[6px] flex-row shrink min-w-0">
          <Core.Pressable
            className={
              choice === 'fabrika-prev-btn'
                ? 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row ring-2 ring-primary ring-offset-2'
                : 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row'
            }
            aria-pressed={choice === 'fabrika-prev-btn'}
            onPress={() => select('fabrika-prev-btn', '')}
          >
            <Core.Icon
              name="chevron_left"
              size={20}
              color="on-surface"
            />
          </Core.Pressable>
          <Core.View
            className="flex items-center gap-[4px] flex-row"
            id="fabrika-page-buttons"
          />
          <Core.Pressable
            className={
              choice === 'fabrika-next-btn'
                ? 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row ring-2 ring-primary ring-offset-2'
                : 'flex items-center justify-center w-8 h-8 rounded bg-surface border border-outline-variant hover:bg-surface-container disabled:opacity-40 disabled:pointer-events-none flex-row'
            }
            aria-pressed={choice === 'fabrika-next-btn'}
            onPress={() => select('fabrika-next-btn', '')}
          >
            <Core.Icon
              name="chevron_right"
              size={20}
              color="on-surface"
            />
          </Core.Pressable>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
