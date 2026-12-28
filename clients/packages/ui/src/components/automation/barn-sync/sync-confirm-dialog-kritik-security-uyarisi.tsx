'use client'

import * as Core from '../../core'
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
              {'Critical Security Warning: Close the Game on All Devices'}
            </Core.T>
            <Core.T
              v="body-md"
              tone="on-surface"
            >
              <Rich
                value={[
                  { t: "Before starting transfer, Township game's " },
                  {
                    t: 'Completely closed on all platforms including Android, iOS and PC/Mac',
                    bold: true,
                  },
                  { t: ' it should be.' },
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
                    t: 'If transfer is made while the game is open on any device or running in the background ',
                  },
                  { t: 'Township team may detect this as cheating', bold: true },
                  { t: ' and your village account will be permanently restricted.' },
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
            {'Total to Transfer'}
          </Core.T>
          <Core.T
            v="mono"
            tone="primary"
            className="text-title-sm tabular-nums"
          >
            {'559 Pieces (11 items)'}
          </Core.T>
        </Core.View>
        <Core.View className="flex flex-col text-right shrink min-w-0">
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {'Target Village'}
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
            'I checked that the game is completely closed on all platforms (Android, iOS and desktop) and confirm the transfer.'
          }
        </Core.T>
      </Core.View>
    </Core.View>
  )
}
