'use client'

import * as Core from '../core'
import { Image } from 'tamagui'
import { UYGULAMA_KULLANICILARINDAN_I_GLOBAL_HELP_LIST_ITEMS } from './content.generated'

function UygulamaKullanicilarindanIGlobalHelpListItem({
  item,
}: { item: (typeof UYGULAMA_KULLANICILARINDAN_I_GLOBAL_HELP_LIST_ITEMS)[number] }) {
  return (
    <Core.View className="help-card bg-surface border border-outline-variant rounded p-[16px] flex flex-col sm:flex-row sm:items-center justify-between gap-[16px]">
      <Core.View className="flex items-start gap-[12px] flex-row shrink min-w-0">
        <Core.View className="w-12 h-12 rounded bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0 flex-row">
          <Image
            src={item.src}
            alt={item.alt}
            className="w-8 h-8 object-contain"
          />
        </Core.View>
        <Core.View className="flex flex-col gap-[4px] shrink min-w-0">
          <Core.View className="flex flex-wrap items-center gap-[8px] flex-row">
            <Core.T
              v="title-md"
              tone="on-surface"
              className="shrink min-w-0"
            >
              {item.title}
            </Core.T>
            <Core.T
              v="label-sm"
              tone="primary"
              className="px-[8px] py-[2px] rounded-full bg-surface-container-low border border-outline-variant shrink min-w-0"
            >
              {'Desktop App Onaylı'}
            </Core.T>
          </Core.View>
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
          >
            {item.label}
          </Core.T>
          <Core.T
            v="body-md"
            tone="on-surface-variant"
          >
            {item.description}
          </Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="flex sm:flex-col items-center sm:items-end justify-between gap-[8px] shrink-0 flex-row">
        <Core.T
          v="mono"
          tone={item.tone}
          className="shrink min-w-0 tabular-nums"
        >
          {item.step}
        </Core.T>
        <Core.Pressable className="help-send-btn flex items-center gap-[6px] rounded-full bg-primary px-[16px] py-[8px] hover:bg-primary-container transition-colors flex-row shrink min-w-0">
          <Core.Icon
            name="volunteer_activism"
            size={20}
            color="on-primary"
          />
          <Core.T
            v="label-sm"
            tone="on-primary"
            className="shrink min-w-0"
          >
            {'Yardım Gönder'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}

export function UygulamaKullanicilarindanIGlobalHelpList() {
  return (
    <Core.View
      className="flex flex-col gap-[12px]"
      id="global-help-list"
    >
      {UYGULAMA_KULLANICILARINDAN_I_GLOBAL_HELP_LIST_ITEMS.map((item) => (
        <UygulamaKullanicilarindanIGlobalHelpListItem
          key={String(item.src)}
          item={item}
        />
      ))}
    </Core.View>
  )
}
