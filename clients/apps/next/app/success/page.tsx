'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SuccessScreen } from 'app/features/checkout/success-screen'
import { loadCompletedOrder, loadSession } from 'app/lib/catalog'
import { Spinner, YStack } from '@my/ui'

export default function Page() {
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const session = loadSession()
    const order = loadCompletedOrder()
    if (!session) {
      router.replace('/landing')
      return
    }
    if (!order) {
      router.replace('/store')
      return
    }
    setReady(true)
  }, [router])

  if (!ready) {
    return (
      <YStack flex={1} minHeight="100vh" items="center" justify="center" bg="$background">
        <Spinner size="large" color="$green9" />
      </YStack>
    )
  }

  return <SuccessScreen onBackToStore={() => router.push('/store')} />
}
