'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function RehberAciklamasiDescriptionPart23() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[8px]">
      <Core.View className="flex items-center gap-[8px] flex-row">
        <Image
          src="/icons/4bcaacc8-d34c-5f15-9f81-3ba3240a0604.svg"
          alt=""
          className="w-4 h-4 shrink-0"
        />
        <Core.T
          v="title-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Hızlı T-Cash İpucu'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          '51 başarımın tüm kademelerini tamamlayarak oyun içinde 560+ T-Cash kazanabilir veya hemen paketlere göz atabilirsiniz.'
        }
      </Core.T>
      <Core.Pressable className="flex items-center gap-[4px] hover:underline flex-row">
        <Core.T
          v="label-sm"
          tone="primary"
          className="shrink min-w-0"
        >
          {'T-Cash Paketlerini İncele'}
        </Core.T>
        <Core.Icon
          name="arrow_forward"
          size={20}
          color="primary"
        />
      </Core.Pressable>
    </Core.View>
  )
}
