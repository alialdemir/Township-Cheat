'use client'

import * as Core from '../core'

export function SaticiVeriSorumlusuOnBilgilendirme() {
  return (
    <Core.View
      className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px]"
      id="on-bilgilendirme"
    >
      <Core.View className="flex flex-wrap items-center justify-between gap-[8px] border-b border-outline-variant pb-[8px] flex-row">
        <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
          <Core.View className="flex items-center justify-center w-9 h-9 rounded bg-surface-container-low border border-outline-variant flex-row">
            <Core.Icon
              name="fact_check"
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
            {'Ön Bilgilendirme Formu'}
          </Core.T>
        </Core.View>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
          className="px-[10px] py-[4px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
        >
          {'Ödeme Öncesi Beyan'}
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
            {'Temel Nitelikler ve Fiyatlandırma'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Sepette listelenen tüm paketlerin KDV dahil Türk Lirası (TL) tutarları, varsa uygulanan kupon indirimleri ve teslim edilecek T-Cash / Altın / İtem miktarları ödeme ekranında açıkça gösterilir.'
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
            {'Ödeme ve Teslimat Yöntemi'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Ödeme yalnızca 3D Secure destekli banka/kredi kartı ile alınır. Başarılı ödeme sonrasında ürün tutarı Köy Sync kuyruğuna eklenir ve fiziksel kargo ücreti uygulanmaz.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
