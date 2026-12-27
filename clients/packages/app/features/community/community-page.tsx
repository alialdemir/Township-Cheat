'use client'

import { Header, Community, Core, Landing } from '@my/ui'

export function CommunityPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <Community.Hero />
        <Community.UygulamaKullanicilarindanI />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
