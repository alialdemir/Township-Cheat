'use client'

import { Header, Core, Landing, Wiki } from '@my/ui'

export function WikiPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <Wiki.Hero />
        <Wiki.SeviyeAtlamaTablosu />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
