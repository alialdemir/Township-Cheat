'use client'

import * as Core from '../core'

export function SaticiVeriSorumlusuPart9() {
  return (
    <Core.View className="flex flex-col gap-[8px]">
      <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
          <Core.View className="flex items-center gap-[8px] flex-row">
            <Core.T
              v="title-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {'Zorunlu Çerezler'}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'Her Zaman Aktif'}
            </Core.T>
          </Core.View>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Sepet oturumu, 3D Secure kart doğrulaması ve #TS oyuncu kimliği güvenliği için gereklidir; kapatılamaz.'
            }
          </Core.T>
        </Core.View>
        <Core.Pressable className="relative flex h-7 w-12 shrink-0 items-center rounded-full bg-primary opacity-75 cursor-not-allowed flex-row">
          <Core.View className="inline-block h-5 w-5 translate-x-6 rounded-full bg-on-primary" />
        </Core.Pressable>
      </Core.View>
      <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {'Performans & Analitik Çerezler'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Sayfa yükleme hızını ve Desktop App Köy Sync bağlantı kararlılığını iyileştirmemize yardımcı olur.'
            }
          </Core.T>
        </Core.View>
        <Core.Pressable className="cookie-switch relative flex h-7 w-12 shrink-0 items-center rounded-full bg-primary transition-colors flex-row">
          <Core.View className="switch-knob inline-block h-5 w-5 translate-x-6 rounded-full bg-on-primary transition-transform" />
        </Core.Pressable>
      </Core.View>
      <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
          <Core.T
            v="title-md"
            tone="on-surface"
          >
            {'Kişiselleştirme & Kampanya Çerezleri'}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {
              'Regatta sezon indirimleri, özel kupon kodları ve köy seviyenize uygun paket önerilerini hatırlatır.'
            }
          </Core.T>
        </Core.View>
        <Core.Pressable className="cookie-switch relative flex h-7 w-12 shrink-0 items-center rounded-full bg-outline-variant transition-colors flex-row">
          <Core.View className="switch-knob inline-block h-5 w-5 translate-x-1 rounded-full bg-surface transition-transform" />
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
