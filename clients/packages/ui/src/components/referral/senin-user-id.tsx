'use client'

import * as Core from '../core'
import { useState } from 'react'
import { Input } from 'tamagui'
import { SeninUserIdDavetEttiginArkadaslar } from './senin-user-id-davet-ettigin-arkadaslar'

export function SeninUserId({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] items-start">
      <Core.View className="bg-surface border border-outline-variant rounded p-[24px] flex flex-col gap-[16px] shrink min-w-0">
        {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
        <Core.T
          role="heading"
          aria-level={2}
          v="headline-md"
          tone="on-surface"
        >
          {'Senin User ID Davet Kodun'}
        </Core.T>
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {"Etrafındaki farklı cihazlardan oyuna başlayan arkadaşlarınla bu User ID'yi paylaş."}
        </Core.T>
        <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex items-center justify-between gap-[12px] flex-row">
          <Core.T
            v="mono"
            tone="primary"
            className="shrink min-w-0 tabular-nums"
          >
            {'TS-849201'}
          </Core.T>
          <Core.Pressable
            className={
              choice === 'copy-ref-btn'
                ? 'flex items-center gap-[6px] px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface hover:opacity-90 flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center gap-[6px] px-[16px] py-[8px] rounded-full bg-inverse-surface text-inverse-on-surface hover:opacity-90 flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'copy-ref-btn'}
            onPress={() => select('copy-ref-btn', 'ref-result-box')}
          >
            <Core.Icon
              name="content_copy"
              size={20}
              color="on-surface"
            />
            <Core.T
              v="label-md"
              className="shrink min-w-0"
            >
              {'Kopyala'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
        <SeninUserIdDavetEttiginArkadaslar />
      </Core.View>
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
            <Core.Pressable
              className={
                choice === 'claim-ref-btn'
                  ? 'px-[24px] py-[10px] rounded-full bg-primary hover:bg-primary-container transition-colors shrink min-w-0 ring-2 ring-primary ring-offset-2'
                  : 'px-[24px] py-[10px] rounded-full bg-primary hover:bg-primary-container transition-colors shrink min-w-0'
              }
              aria-pressed={choice === 'claim-ref-btn'}
              onPress={() => select('claim-ref-btn', 'ref-result-box')}
            >
              <Core.T
                v="label-md"
                tone="on-primary"
              >
                {'Doğrula & Bonus Al'}
              </Core.T>
            </Core.Pressable>
          </Core.View>
        </Core.View>
        {choice === 'claim-ref-btn' && (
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
        )}
      </Core.View>
    </Core.View>
  )
}
