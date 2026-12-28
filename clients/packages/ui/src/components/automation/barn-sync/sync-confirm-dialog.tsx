'use client'

import * as Core from '../../core'
import { useState } from 'react'
import { SyncConfirmDialogKritikSecurityUyarisi } from './sync-confirm-dialog-kritik-security-uyarisi'

export function SyncConfirmDialog({ goTo }: { goTo: (id: string) => void }) {
  const [choice, setChoice] = useState<string | null>(null)
  const select = (value: string, target: string) => {
    setChoice(value)
    if (target) requestAnimationFrame(() => goTo(target))
  }

  return (
    <Core.View
      className="fixed inset-[0px] z-50 flex items-center justify-center bg-inverse-surface/65 backdrop-blur-sm p-[16px] flex-row"
      id="sync-confirm-dialog"
    >
      <Core.View className="w-full max-w-lg bg-surface border border-outline-variant rounded-lg shadow-xl overflow-hidden flex flex-col">
        <Core.View className="px-[24px] py-[16px] bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-[12px] flex-row">
          <Core.View className="flex items-center gap-[10px] flex-row shrink min-w-0">
            <Core.View className="w-9 h-9 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 flex-row">
              <Core.Icon
                name="cloud_download"
                size={22}
                color="primary"
              />
            </Core.View>
            <Core.View className="shrink min-w-0">
              {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
              <Core.T
                role="heading"
                aria-level={2}
                v="title-lg"
                tone="on-surface"
              >
                {'products Transfer to My Village'}
              </Core.T>
              <Core.T
                v="mono"
                tone="on-surface-variant"
                className="tabular-nums"
              >
                {'559 Pieces → YeşilVadi (#TS-849201)'}
              </Core.T>
            </Core.View>
          </Core.View>
          <Core.Pressable
            className={
              choice === 'btn-dialog-close-x'
                ? 'w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors flex-row ring-2 ring-primary ring-offset-2'
                : 'w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center transition-colors flex-row'
            }
            aria-pressed={choice === 'btn-dialog-close-x'}
            onPress={() => select('btn-dialog-close-x', 'sync-confirm-dialog')}
          >
            <Core.Icon
              name="close"
              size={20}
              color="on-surface-variant"
            />
          </Core.Pressable>
        </Core.View>
        <SyncConfirmDialogKritikSecurityUyarisi />
        <Core.View className="px-[24px] py-[16px] bg-surface-container-low border-t border-outline-variant flex items-center justify-end gap-[12px] flex-row">
          <Core.Pressable
            className={
              choice === 'btn-dialog-cancel'
                ? 'flex items-center justify-center gap-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container px-[20px] py-[10px] transition-colors flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center justify-center gap-[6px] rounded-full bg-surface border border-outline-variant hover:bg-surface-container px-[20px] py-[10px] transition-colors flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'btn-dialog-cancel'}
            onPress={() => select('btn-dialog-cancel', '')}
          >
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Aktarma'}
            </Core.T>
          </Core.Pressable>
          <Core.Pressable
            className={
              choice === 'btn-dialog-confirm'
                ? 'flex items-center justify-center gap-[8px] rounded-full bg-primary hover:bg-primary-container disabled:opacity-45 disabled:cursor-not-allowed px-[24px] py-[10px] transition-colors flex-row shrink min-w-0 ring-2 ring-primary ring-offset-2'
                : 'flex items-center justify-center gap-[8px] rounded-full bg-primary hover:bg-primary-container disabled:opacity-45 disabled:cursor-not-allowed px-[24px] py-[10px] transition-colors flex-row shrink min-w-0'
            }
            aria-pressed={choice === 'btn-dialog-confirm'}
            onPress={() => select('btn-dialog-confirm', '')}
          >
            <Core.Icon
              name="download"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-md"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Transfer (559 Pieces)'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
