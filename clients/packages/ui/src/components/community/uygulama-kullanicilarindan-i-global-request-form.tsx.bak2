'use client'

import * as Core from '../core'
import { Input } from 'tamagui'

export function UygulamaKullanicilarindanIGlobalRequestForm() {
  return (
    <Core.View
      className="flex flex-col gap-[12px]"
      id="global-request-form"
    >
      <Core.View className="flex flex-col gap-[4px]">
        <Core.T
          v="label-sm"
          tone="on-surface"
        >
          {'İstenen Ürün'}
        </Core.T>
        <Core.View />
      </Core.View>
      <Core.View className="flex flex-col gap-[4px]">
        <Core.T
          v="label-sm"
          tone="on-surface"
        >
          {'Adet'}
        </Core.T>
        <Input
          className="rounded bg-surface border border-outline-variant px-[12px] py-[8px]"
          placeholder=""
        />
      </Core.View>
      <Core.View className="flex flex-col gap-[4px]">
        <Core.T
          v="label-sm"
          tone="on-surface"
        >
          {'Kısa Not (İsteğe Bağlı)'}
        </Core.T>
        <Input
          className="rounded bg-surface border border-outline-variant px-[12px] py-[8px]"
          placeholder="Örn: Tren yüklemesi için acil..."
        />
      </Core.View>
      <Core.Pressable className="w-full py-[10px] rounded-full bg-primary hover:bg-primary-container transition-colors mt-[4px]">
        <Core.T
          v="label-md"
          tone="on-primary"
        >
          {'Global Yardım İsteği Yayınla'}
        </Core.T>
      </Core.Pressable>
    </Core.View>
  )
}
