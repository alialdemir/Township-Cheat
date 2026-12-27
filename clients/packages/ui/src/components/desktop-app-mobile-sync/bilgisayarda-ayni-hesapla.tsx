'use client'

import * as Core from '../core'

export function BilgisayardaAyniHesapla() {
  return (
    <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex flex-col md:flex-row md:items-center justify-between gap-[16px]">
      <Core.View className="flex items-start gap-[12px] flex-row shrink min-w-0">
        <Core.View className="flex items-center justify-center w-7 h-7 rounded-full bg-primary shrink-0 mt-[2px] flex-row">
          <Core.T
            v="mono"
            tone="on-primary"
          >
            {'4'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={2}
            v="title-md"
            tone="on-surface"
          >
            {'Bilgisayarda Aynı Hesapla Açın'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Bilgisayarınızdaki Township oyununu açıp aynı sosyal medya hesabıyla giriş yapın. Köyünüz yüklendikten sonra oyunu tüm cihazlarda kapatıp Desktop App üzerinden aktarım yapabilirsiniz.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.Pressable className="flex items-center justify-center gap-[6px] rounded-full bg-primary px-[20px] py-[10px] hover:bg-primary-container shrink-0 flex-row">
        <Core.T
          v="label-md"
          tone="on-primary"
          className="shrink min-w-0"
        >
          {'Ana Ekrana Geç'}
        </Core.T>
        <Core.Icon
          name="arrow_forward"
          size={20}
          color="on-primary"
        />
      </Core.Pressable>
    </Core.View>
  )
}
