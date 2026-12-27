'use client'

import * as Core from '../core'
import { useState } from 'react'

export function Hero({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded px-[16px] py-[12px] flex flex-wrap items-center justify-between gap-[8px] flex-row">
      <Core.View className="flex items-center gap-[8px] flex-row shrink min-w-0">
        <Core.Icon
          name="info"
          size={20}
          color="primary"
        />
        <Core.T
          v="label-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'İlk Giriş Çerez Onay Bandı Önizlemesi'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
          className="shrink min-w-0"
        >
          {'— Yalnızca ilk ziyarette alt kısımda tek seferlik gösterilir.'}
        </Core.T>
      </Core.View>
      <Core.Pressable
        className={
          choice === 'btn-reopen-banner'
            ? 'flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
            : 'flex items-center gap-[6px] px-[14px] py-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container flex-row shrink min-w-0'
        }
        aria-pressed={choice === 'btn-reopen-banner'}
        onPress={() => select('btn-reopen-banner', 'cookie-consent-banner')}
      >
        <Core.Icon
          name="refresh"
          size={20}
          color="primary"
        />
        <Core.T
          v="label-sm"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {'Bandı Yeniden Göster'}
        </Core.T>
      </Core.Pressable>
    </Core.View>
  )
}
