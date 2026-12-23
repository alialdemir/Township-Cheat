'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Spinner, YStack } from '@my/ui'

export default function Page() {
  const router = useRouter()

  useEffect(() => {
    router.replace('/landing')
  }, [router])

  return (
    <YStack flex={1} minHeight="100vh" items="center" justify="center" bg="$background">
      <Spinner size="large" color="$green9" />
    </YStack>
  )
}
