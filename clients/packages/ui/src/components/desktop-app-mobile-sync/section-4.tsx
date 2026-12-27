'use client'

import * as Core from '../core'
import { Linking } from 'react-native'

export function Section4() {
  return (
    <Core.View className="bg-surface-container-low border border-outline-variant rounded p-[16px] flex flex-wrap items-center justify-between gap-[12px] flex-row">
      <Core.View className="flex flex-col gap-[2px] shrink min-w-0">
        <Core.T
          v="label-md"
          tone="on-surface"
        >
          {'Resmî Oyun ve Yardım Bağlantıları'}
        </Core.T>
        <Core.T
          v="label-sm"
          tone="on-surface-variant"
        >
          {'Oyun indirme veya hesap kurtarma için Playrix resmî sayfalarını kullanabilirsiniz.'}
        </Core.T>
      </Core.View>
      <Core.View className="flex flex-wrap items-center gap-[12px] flex-row shrink min-w-0">
        <Core.Pressable
          className="flex items-center gap-[6px] rounded bg-surface border border-outline-variant px-[14px] py-[8px] hover:border-primary flex-row shrink min-w-0"
          onPress={() => Linking.openURL('https://playrix.com/games/township')}
        >
          <Core.Icon
            name="open_in_new"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-sm"
            tone="primary"
            className="shrink min-w-0"
          >
            {'Playrix Township'}
          </Core.T>
        </Core.Pressable>
        <Core.Pressable
          className="flex items-center gap-[6px] rounded bg-surface border border-outline-variant px-[14px] py-[8px] hover:border-primary flex-row shrink min-w-0"
          onPress={() => Linking.openURL('https://playrix.helpshift.com/hc/en/3-township/')}
        >
          <Core.Icon
            name="support_agent"
            size={20}
            color="primary"
          />
          <Core.T
            v="label-sm"
            tone="primary"
            className="shrink min-w-0"
          >
            {'Resmî Yardım Merkezi'}
          </Core.T>
        </Core.Pressable>
      </Core.View>
    </Core.View>
  )
}
