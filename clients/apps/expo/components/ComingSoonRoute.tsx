import { router } from 'expo-router'
import { ComingSoonScreen } from '@repo/app'

export function ComingSoonRoute({
  moduleKey,
  plannedOrder,
}: {
  moduleKey?: string
  plannedOrder?: number
}) {
  return (
    <ComingSoonScreen
      moduleKey={moduleKey}
      plannedOrder={plannedOrder}
      onGoHome={() => router.replace('/magaza')}
      onGoDepot={() => router.replace('/otomasyon-ambar')}
    />
  )
}
