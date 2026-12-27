'use client'

import { Header, Core, Landing, Search } from '@my/ui'

export function SearchPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="max-w-7xl w-full mx-auto px-[24px] py-[24px] flex flex-col gap-[24px]">
        <Search.Hero />
        <Search.Section2 />
        <Search.ResultsGrid />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
