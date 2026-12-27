'use client'

import * as Core from '../core'
import { Input } from 'tamagui'
import { HeroTownshipMarketA } from './hero-township-market-a'

export function Hero() {
  return (
    <Core.View className="fixed inset-[0px] z-50 bg-on-surface/50 flex items-center justify-center p-[16px] flex-row">
      <Core.View className="w-full max-w-md bg-surface border-2 border-on-surface rounded p-[24px] flex flex-col gap-[16px] shadow-lg">
        <HeroTownshipMarketA />
        <Core.T
          v="body-md"
          tone="on-surface-variant"
        >
          {
            'Mağazadaki tüm sayfaları giriş yapmadan gezebilirsiniz. Satın alma, depo senkronizasyonu veya davet bonusu için giriş yapın.'
          }
        </Core.T>
        <Core.View className="flex flex-col gap-[12px]">
          <Core.View className="flex flex-col gap-[4px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Kullanıcı Adı'}
            </Core.T>
            <Input
              className="w-full rounded bg-surface-container-low border border-outline-variant px-[14px] py-[8px] placeholder:text-on-surface-variant focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="emrekaya veya #TS-849201"
            />
          </Core.View>
          <Core.View className="flex flex-col gap-[4px]">
            <Core.T
              v="label-md"
              tone="on-surface"
            >
              {'Şifre'}
            </Core.T>
            <Input
              className="w-full rounded bg-surface-container-low border border-outline-variant px-[14px] py-[8px] placeholder:text-on-surface-variant focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="••••••••"
            />
          </Core.View>
          <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-primary px-[24px] py-[10px] hover:bg-primary-container transition-colors mt-[4px] flex-row">
            <Core.Icon
              name="login"
              size={20}
              color="on-primary"
            />
            <Core.T
              v="label-md"
              tone="on-primary"
              className="shrink min-w-0"
            >
              {'Kullanıcı Adı ile Giriş Yap'}
            </Core.T>
          </Core.Pressable>
        </Core.View>
        <Core.View className="flex items-center gap-[12px] flex-row">
          <Core.View className="h-px flex-1 bg-outline-variant" />
          <Core.T
            v="label-sm"
            tone="on-surface-variant"
            className="shrink min-w-0"
          >
            {'veya'}
          </Core.T>
          <Core.View className="h-px flex-1 bg-outline-variant" />
        </Core.View>
        <Core.Pressable className="w-full flex items-center justify-center gap-[8px] rounded-full bg-surface-container-low border-2 border-primary px-[20px] py-[10px] hover:bg-surface-container transition-colors flex-row">
          <Core.Icon
            name="desktop_windows"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-md"
            tone="primary"
            className="shrink min-w-0"
          >
            {'Desktop App ile Giriş Yap'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
