'use client'

import * as Core from '../../core'
import { useState } from 'react'
import { ProductSecimiVeProductSecimiVe } from './product-secimi-ve-product-secimi-ve'
import { ProductSecimiVePart2 } from './product-secimi-ve-part-2'
export function ProductSecimiVe({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] items-start">
      <ProductSecimiVeProductSecimiVe />
      <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="title-lg"
          tone="on-surface"
        >
          {'Production Options'}
        </Core.T>
        <Core.View className="flex flex-col gap-[8px]">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Production Order'}
          </Core.T>
          <Core.View className="grid grid-cols-2 gap-[8px]">
            <Core.Pressable className="mode-btn py-[8px] px-[12px] rounded-full bg-inverse-surface text-inverse-on-surface shrink min-w-0">
              <Core.T v="label-sm">{'mixed Produce'}</Core.T>
            </Core.Pressable>
            <Core.Pressable className="mode-btn py-[8px] px-[12px] rounded-full bg-surface border border-outline-variant shrink min-w-0">
              <Core.T
                v="label-sm"
                tone="on-surface"
              >
                {'Produce Sequentially'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
        </Core.View>
        <ProductSecimiVePart2 />
        <Core.View className="flex flex-col gap-[8px]">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Time Speedup'}
          </Core.T>
          <Core.View className="grid grid-cols-4 gap-[8px]">
            <Core.Pressable className="speed-btn py-[8px] rounded-full bg-surface border border-outline-variant shrink min-w-0">
              <Core.T
                v="mono"
                tone="on-surface"
              >
                {'1x'}
              </Core.T>
            </Core.Pressable>
            <Core.Pressable className="speed-btn py-[8px] rounded-full bg-surface border border-outline-variant shrink min-w-0">
              <Core.T
                v="mono"
                tone="on-surface"
              >
                {'2x'}
              </Core.T>
            </Core.Pressable>
            <Core.Pressable className="speed-btn py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface shrink min-w-0">
              <Core.T v="mono">{'3x'}</Core.T>
            </Core.Pressable>
            <Core.Pressable className="speed-btn py-[8px] rounded-full bg-surface border border-outline-variant shrink min-w-0">
              <Core.T
                v="mono"
                tone="tertiary"
              >
                {'10x'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
        </Core.View>
        <Core.Pressable
          className={
            choice === 'save-queue-btn'
              ? 'w-full py-[10px] rounded-full bg-primary hover:bg-primary-container transition-colors mt-[4px] ring-2 ring-primary ring-offset-2'
              : 'w-full py-[10px] rounded-full bg-primary hover:bg-primary-container transition-colors mt-[4px]'
          }
          aria-pressed={choice === 'save-queue-btn'}
          onPress={() => select('save-queue-btn', 'auto-toast-text')}
        >
          <Core.T
            v="label-md"
            tone="on-primary"
          >
            {'Save Queue and Start'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
