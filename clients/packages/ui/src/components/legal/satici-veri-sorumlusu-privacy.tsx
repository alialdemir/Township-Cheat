'use client'

import * as Core from '../core'

export function SaticiVeriSorumlusuGizlilik() {
  return (
    <Core.View
      className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
      id="gizlilik"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
        <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
          <Core.View className="flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex-row">
            <Core.Icon
              name="lock"
              size={22}
              color="primary"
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
            {'Gizlilik Sözleşmesi (KVKK)'}
          </Core.T>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
        >
          {'6698 Sayılı KVKK'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col gap-[8px]">
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="on-surface"
          >
            {'İşlenen Oyuncu ve Hesap Verileri'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Teslimat ve davet bonuslarının doğru çalışması amacıyla yalnızca Township Oyuncu ID (#TS kodu), köy adı, klan bilgisi, sipariş kayıtları ve davet referans eşleşmeleri işlenir. Kart numaraları sunucularımızda saklanmaz.'
            }
          </Core.T>
        </Core.View>
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-col gap-[4px]">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={3}
            v="title-md"
            tone="on-surface"
          >
            {'Veri Güvenliği ve Haklarınız'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'KVKK Madde 11 kapsamında verilerinize erişim, düzeltme veya silme taleplerinizi destek@townshipmarket.com adresine iletebilirsiniz.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
