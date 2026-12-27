'use client'

import { Header, Core, DesktopAppFaq, Landing } from '@my/ui'

export function DesktopAppFaqPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="lg:col-span-9 p-[20px] md:p-[24px] flex flex-col gap-[20px]">
        <DesktopAppFaq.Hero />
        <DesktopAppFaq.Section2 />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
