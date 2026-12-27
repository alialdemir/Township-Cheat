'use client'

import { Core, DesktopAppMobileSync, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function DesktopAppMobileSyncPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="lg:col-span-9 p-[20px] md:p-[24px] flex flex-col gap-[24px]">
        <DesktopAppMobileSync.Hero />
        <DesktopAppMobileSync.AyarlariAcin />
        <DesktopAppMobileSync.BilgisayardaAyniHesapla />
        <DesktopAppMobileSync.Section4 />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
