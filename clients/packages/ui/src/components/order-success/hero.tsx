'use client'

import * as Core from '../core'

export function Hero() {
  return (
    <Core.View className="bg-surface-container-low border-2 border-primary rounded p-[32px] flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
      <Core.View className="flex items-start gap-[16px] flex-row shrink min-w-0">
        <Core.View className="flex items-center justify-center w-12 h-12 rounded-full bg-primary shrink-0 flex-row">
          <Core.Icon
            name="check_circle"
            size={20}
            color="on-primary"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant shrink min-w-0"
            >
              {'3D Secure Onaylandı'}
            </Core.T>
            <Core.T
              v="mono"
              tone="on-surface-variant"
              className="shrink min-w-0 tabular-nums"
            >
              {'Sipariş No: #TP-2026-84921'}
            </Core.T>
          </Core.View>
          {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
          <Core.T
            role="heading"
            aria-level={1}
            v="headline-lg"
            tone="on-surface"
          >
            {'Ödemeniz Başarıyla Tamamlandı!'}
          </Core.T>
          <Core.T
            v="body-lg"
            tone="on-surface-variant"
          >
            {
              'YeşilVadi Kasabası (#TS-849201) hesabınız için 1.200 T-Cash ve Ambar Mega Set hazır. Aşağıdan köyünüze senkronize edebilirsiniz.'
            }
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="bg-surface border border-outline-variant rounded p-[16px] flex flex-col gap-[4px] shrink-0 min-w-[200px]">
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'Ödenen Tutar (Kart •••• 8492)'}
        </Core.T>
        <Core.T
          v="mono"
          tone="primary"
          className="tabular-nums"
        >
          {'658,00 TL'}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'25 Aralık 2026 • 19:32'}
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
