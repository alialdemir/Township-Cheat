'use client'

import { Header, Core, Landing, Login } from '@my/ui'

export function LoginPage() {
  return (
    <Core.View className="min-h-screen bg-surface">
      <Header />
      <Core.View className="w-full">
        <Login.Hero />
      </Core.View>
      <Landing.Footer />
    </Core.View>
  )
}
