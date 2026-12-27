'use client'

import { Header, Core, DesktopAppMobileSync, Landing } from '@my/ui'

export function DesktopAppMobileSyncPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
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
