'use client'

import { useRouter } from 'next/navigation'
import { ComingSoonScreen } from '@repo/app'

export function ComingSoonRoute({
  moduleKey,
  plannedOrder,
}: {
  moduleKey?: string
  plannedOrder?: number
}) {
  const router = useRouter()
  return (
    <ComingSoonScreen
      moduleKey={moduleKey}
      plannedOrder={plannedOrder}
      onGoHome={() => router.push('/magaza')}
      onGoDepot={() => router.push('/otomasyon-ambar')}
    />
  )
}
