'use client'

import * as Core from '../core'
import { Input } from 'tamagui'

export function SeninUserIdArkadasininUserId() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
      {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
      <Core.T
        role="heading"
        aria-level={2}
        v="headline-md"
        tone="on-surface"
      >
        {"Arkadaşının User ID'si ile Giriş / Eşleştir"}
      </Core.T>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          "Seni davet eden arkadaşının User ID'sini gir. Sistem ID'yi veritabanında bulduğunda ikinize de anında bonus T-Cash ve Altın tanımlar."
        }
      </Core.T>
      <Core.View className="flex flex-col gap-[8px]">
        <Core.T
          v="label-md"
          tone="on-surface"
        >
          {"Arkadaşının User ID'si"}
        </Core.T>
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Input
            className="flex-1 rounded bg-surface-container-low border border-outline-variant px-[16px] py-[10px] focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Örn: TS-512904"
          />
          <Core.Pressable className="px-[24px] py-[10px] rounded-full bg-primary hover:bg-primary-container transition-colors shrink min-w-0">
            <Core.T
              v="label-md"
              tone="on-primary"
            >
              {'Doğrula & Bonus Al'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
      <Core.View
        className="bg-surface-container-low border border-primary rounded p-[14px] flex items-center gap-[10px] flex-row"
        id="ref-result-box"
      >
        <Core.Icon
          name="check_circle"
          size={22}
          color="primary"
        />
        <Core.T
          v="body-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'User ID doğrulandı! İki hesaba da +150 T-Cash ve +25.000 Altın eklendi.'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
