'use client'

import { Core, DesktopApp, Landing } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function DesktopAppPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="lg:col-span-9 p-[20px] md:p-[24px] flex flex-col gap-[24px]">
        <DesktopApp.Hero />
        <DesktopApp.PanelDepo goTo={goTo} />
        <DesktopApp.OtomasyonModulleriTarih />
        <DesktopApp.ExtraHatlarExtra goTo={goTo} />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
