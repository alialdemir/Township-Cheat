'use client'

import * as Core from '../core'
import { SYNC_CONFIRM_DIALOG_KRITIK_SECURITY_UYARISI_ITEMS } from './content.generated'
import { Rich } from './rich'
import { Input } from 'tamagui'

function SyncConfirmDialogKritikSecurityUyarisiItem({
  item,
}: { item: (typeof SYNC_CONFIRM_DIALOG_KRITIK_SECURITY_UYARISI_ITEMS)[number] }) {
  return (
    <Core.View className="flex items-center gap-[4px] px-[10px] py-[2px] rounded-full bg-surface border border-outline-variant flex-row shrink min-w-0">
      <Core.Icon
        name={item.icon}
        size={20}
        color="tertiary"
      />
      <Core.T
        v="label-sm"
        tone="on-surface"
      >
        {item.label}
      </Core.T>
    </Core.View>
  )
}

export function SyncConfirmDialogKritikSecurityUyarisi() {
  return (
    <Core.View className="p-[24px] flex flex-col gap-[16px]">
      <Core.View className="rounded border border-tertiary bg-surface-container-low p-[16px] flex flex-col gap-[10px]">
        <Core.View className="flex items-start gap-[10px] flex-row">
          <Core.View className="shrink-0 mt-[2px]">
            <Core.Icon
              name="warning"
              size={22}
              color="tertiary"
            />
          </Core.View>
          <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
            {/* biome-ignore lint/a11y/useSemanticElements: Tamagui Text */}
            <Core.T
              role="heading"
              aria-level={3}
              tone="tertiary"
              className="text-title-sm"
            >
              {'Kritik Güvenlik Uyarısı: Tüm Cihazlarda Oyunu Kapatın'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface"
            >
              <Rich
                value={[
                  { t: 'Aktarım başlatılmadan önce Township oyununun ' },
                  {
                    t: 'Android, iOS ve PC/Mac dahil tüm platformlarda tamamen kapalı',
                    bold: true,
                  },
                  { t: ' olması gerekir.' },
                ]}
              />
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface-variant"
            >
              <Rich
                value={[
                  {
                    t: 'Oyun herhangi bir cihazda açıkken veya arka planda çalışırken aktarım yapılırsa ',
                  },
                  { t: 'Township ekibi bunu hile olarak algılayabilir', bold: true },
                  { t: ' ve köy hesabınız kalıcı olarak kısıtlanabilir.' },
                ]}
              />
            </Core.T>
          </Core.View>
        </Core.View>
        <Core.View className="flex flex-wrap items-center gap-[6px] pt-[4px] pl-[32px] flex-row">
          {SYNC_CONFIRM_DIALOG_KRITIK_SECURITY_UYARISI_ITEMS.map((item) => (
            <SyncConfirmDialogKritikSecurityUyarisiItem
              key={String(item.icon)}
              item={item}
            />
          ))}
        </Core.View>
      </Core.View>
      <Core.View className="rounded bg-surface-container-low border border-outline-variant px-[16px] py-[12px] flex items-center justify-between gap-[16px] flex-row">
        <Core.View className="flex flex-col shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Aktarılacak Toplam'}
          </Core.T>
          <Core.T
            v="mono"
            tone="primary"
            className="text-title-sm tabular-nums"
          >
            {'559 Parça (11 kalem)'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col text-right shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Hedef Köy'}
          </Core.T>
          <Core.T
            tone="on-surface"
            className="text-title-sm"
          >
            {'YeşilVadi (#TS-849201)'}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex items-start gap-[10px] cursor-pointer select-none flex-row">
        <Input
          className="mt-[2px] rounded border-outline-variant focus:ring-primary"
          placeholder=""
        />
        <Core.T
          v="body-md"
          tone="on-surface"
          className="shrink min-w-0"
        >
          {
            'Oyunun tüm platformlarda (Android, iOS ve masaüstü) tamamen kapalı olduğunu kontrol ettim ve aktarmayı onaylıyorum.'
          }
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
