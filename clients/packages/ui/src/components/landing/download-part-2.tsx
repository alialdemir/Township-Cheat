'use client'

import * as Core from '../core'

export function DownloadSectionPart2({ download }: { download: (name: string) => void }) {
  return (
    <Core.View className="lg:col-span-5 flex flex-col gap-[12px] bg-surface border border-outline-variant rounded p-[24px] shrink min-w-0">
      <Core.View className="flex flex-col gap-[12px]" id="desktop-download-box">
        <Core.Pressable className="w-full flex items-center justify-center gap-[10px] rounded-full bg-primary px-[24px] py-[16px] hover:bg-primary-container transition-colors flex-row">
          <Core.Icon name="download" size={22} color="on-primary" />
          <Core.T v="label-lg" tone="on-primary" className="shrink min-w-0">{'Ücretsiz İndir'}</Core.T>
        </Core.Pressable>
        <Core.View className="flex items-center justify-between px-[4px] flex-row">
          <Core.T v="mono" tone="on-surface-variant" className="shrink min-w-0">{'TownshipMarket-Setup-v2.4.1.exe'}</Core.T>
          <Core.T v="mono" tone="on-surface-variant" className="shrink min-w-0 tabular-nums">{'48.2 MB'}</Core.T>
        </Core.View>
      </Core.View>
      <Core.View className="bg-surface-container-low border border-secondary rounded p-[12px] flex flex-col gap-[8px]" id="card-mobile-notice">
        <Core.View className="flex items-center gap-[8px] flex-row">
          <Core.Icon name="warning" size={20} color="secondary" />
          <Core.T v="label-md" tone="secondary" className="shrink min-w-0">{'Bilgisayar Gereklidir'}</Core.T>
        </Core.View>
        <Core.T v="label-sm" tone="on-surface-variant">{'Desktop App Android, iPhone ve tabletlerde çalışmaz. Kurulum için bu sayfayı Windows veya macOS bilgisayarınızdan açın.'}</Core.T>
      </Core.View>
      <Core.View className="pt-[8px] border-t border-outline-variant flex flex-wrap items-center justify-between gap-[8px] flex-row">
        <Core.T v="label-sm" tone="on-surface-variant" className="shrink min-w-0">{'Diğer sürümler:'}</Core.T>
        <Core.View className="flex items-center gap-[12px] flex-row shrink min-w-0">
          <Core.Pressable className="hover:underline shrink min-w-0" onPress={() => download('TownshipMarket-Setup-v2.4.1.exe')}>
            <Core.T v="label-sm" tone="primary">{'Windows (.exe)'}</Core.T>
          </Core.Pressable>
          <Core.T className="text-outline-variant shrink min-w-0">{'•'}</Core.T>
          <Core.Pressable className="hover:underline shrink min-w-0" onPress={() => download('TownshipMarket-v2.4.1.dmg')}>
            <Core.T v="label-sm" tone="primary">{'macOS (.dmg)'}</Core.T>
          </Core.Pressable>
        </Core.View>
      </Core.View>
    </Core.View>
  )
}
