'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ConnectScreen } from 'app/features/connect/connect-screen'
import { loadSession } from 'app/lib/catalog'
import { Spinner, YStack } from '@my/ui'

export default function Page() {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const session = loadSession()
    if (session) {
      router.replace('/store')
      return
    }
    setReady(true)
  }, [router])

  if (!ready) {
    return (
      <YStack flex={1} minHeight="100vh" items="center" justify="center" bg="$background">
        <Spinner size="large" color="$primary" />
      </YStack>
    )
  }

  return <ConnectScreen onConnected={() => router.push('/store')} />
}
