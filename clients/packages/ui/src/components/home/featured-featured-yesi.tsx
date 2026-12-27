'use client'

import * as Core from '../core'
import { FeaturedFeaturedYesi150TCash } from './featured-featured-yesi-150-t-cash'

export function FeaturedFeaturedYesi() {
  return (
    <Core.View className="flex flex-col gap-[16px]">
      <Core.View className="flex flex-wrap items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
          >
            {'ÖNE ÇIKAN YEŞİL PARA & ALTIN PAKETLERİ'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {'Tüm paketler doğrudan mağaza stokundan 7/24 anında hesabınıza tanımlanır.'}
          </Core.T>
        </Core.View>
        <Core.Pressable className="hover:underline shrink min-w-0">
          <Core.T
            v="label-md"
            tone="primary"
          >
            {'Tüm Paketleri Gör →'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
      <FeaturedFeaturedYesi150TCash />
    </Core.View>
  )
}
