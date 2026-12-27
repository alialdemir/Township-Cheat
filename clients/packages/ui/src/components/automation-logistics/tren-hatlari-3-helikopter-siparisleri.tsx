'use client'

import * as Core from '../core'
import { Image } from 'tamagui'

export function TrenHatlari3HelikopterSiparisleri() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[12px] shrink min-w-0">
      <Core.View className="flex items-center justify-between gap-[12px] flex-row">
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
            <Core.Icon
              name="local_shipping"
              size={20}
              color="primary"
            />
          </Core.View>
          <Core.View className="flex flex-col shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={2}
              v="title-lg"
              tone="on-surface"
            >
              {'Helikopter Siparişleri'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
            >
              {'Kârlı Sipariş Filtresi • 3x Hız'}
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.T
          v="mono"
          tone="secondary"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0 tabular-nums"
        >
          {'+18.450 Altın'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          'Düşük getirili siparişleri otomatik siler; yalnızca yüksek Altın ve XP veren siparişleri teslim eder.'
        }
      </Core.T>
      <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/7c237dc3-51a7-5552-926f-a9267ccabe91.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T v="label-sm">{'Min 450 Altın'}</Core.T>
        </Core.View>
        <Core.View className="flex items-center gap-[4px] px-[10px] py-[4px] rounded bg-surface-container-low border border-outline-variant flex-row shrink min-w-0">
          <Image
            src="/icons/0e1ab4a7-f15e-51c0-846d-febee98e724b.svg"
            alt=""
            className="w-4 h-4"
          />
          <Core.T v="label-sm">{'Yüksek XP'}</Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
