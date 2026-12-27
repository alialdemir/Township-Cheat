'use client'

import { Core, Landing, Login } from '@my/ui'
import { useSectionScroll } from './use-section-scroll'

export function LoginPage() {
  const { goTo } = useSectionScroll()

  return (
    <Core.View className="min-h-screen bg-surface">
      <Landing.Header goTo={goTo} />
      <Core.View className="w-full">
        <Login.Hero />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
