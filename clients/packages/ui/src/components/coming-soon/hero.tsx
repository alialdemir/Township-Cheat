'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="w-full max-w-2xl bg-surface-container-low border border-outline-variant rounded-lg p-[32px] flex flex-col items-center text-center gap-[16px]">
      <Core.View className="w-16 h-16 rounded-full bg-surface border-2 border-on-surface flex items-center justify-center flex-row">
        <Core.Icon
          name="construction"
          size={20}
          color="secondary"
        />
      </Core.View>
      <Core.View className="flex items-center gap-[6px] px-[12px] py-[4px] rounded-full bg-surface border border-outline-variant flex-row">
        <Core.View className="w-2 h-2 rounded-full bg-secondary" />
        <Core.T
          v="label-sm"
          tone="secondary"
        >
          {'Yakında Yayında — Yapım Aşamasında'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-col gap-[8px]">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={1}
          v="headline-lg"
          tone="on-surface"
        >
          {'Bu Sayfa Hazırlanıyor'}
        </Core.T>
        <Core.T
          v="body-lg"
          tone="on-surface-variant"
          className="max-w-lg mx-auto w-full"
        >
          {
            'Seçtiğiniz sayfa şu anda aktif olarak geliştiriliyor. Yakında tüm özellikleriyle burada olacak; bu sırada hazır olan mağaza bölümlerini kullanmaya devam edebilirsiniz.'
          }
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-wrap items-center justify-center gap-[12px] pt-[8px] flex-row">
        <Core.Pressable className="flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[10px] hover:bg-primary-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="home"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-md"
            tone="on-primary"
          >
            {'Ana Sayfaya Dön'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
