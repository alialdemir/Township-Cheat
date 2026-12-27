'use client'

import * as Core from '../core'
import { SATICI_VERI_SORUMLUSU_CEREZ_POLICY_ITEMS } from './content.generated'

function SaticiVeriSorumlusuCerezPolitikasiItem({
  item,
}: { item: (typeof SATICI_VERI_SORUMLUSU_CEREZ_POLICY_ITEMS)[number] }) {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[14px] flex flex-col gap-[4px] shrink min-w-0">
      <Core.T
        v="label-md"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
      <Core.T
        v="mono"
        tone={item.tone}
        className="tabular-nums"
      >
        {item.step}
      </Core.T>
    </Core.View>
  )
}

export function SaticiVeriSorumlusuCerezPolitikasi() {
  return (
    <Core.View
      className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
      id="cerez-politikasi"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
        <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
          <Core.View className="flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex-row">
            <Core.Icon
              name="cookie"
              size={22}
              color="secondary"
            />
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="headline-md"
            tone="on-surface"
            className="shrink min-w-0"
          >
            {'Çerez Politikası'}
          </Core.T>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
        >
          {'Tarayıcı Çerezleri'}
        </Core.T>
      </Core.View>
      <Core.T
        v="body-md"
        tone="on-surface-variant"
      >
        {
          'Township Market web mağazasında sepet durumunuzu korumak, kupon kodlarını doğrulamak ve Köy Sync performansını ölçmek amacıyla çerezler kullanılır. Zorunlu olmayan çerezleri aşağıdaki panelden dilediğiniz zaman açıp kapatabilirsiniz.'
        }
      </Core.T>
      <Core.View className="grid grid-cols-1 md:grid-cols-3 gap-[8px]">
        {SATICI_VERI_SORUMLUSU_CEREZ_POLICY_ITEMS.map((item) => (
          <SaticiVeriSorumlusuCerezPolitikasiItem
            key={String(item.label)}
            item={item}
          />
        ))}
      </Core.View>
    </Core.View>
  )
}
