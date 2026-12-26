import { useRouter } from 'expo-router'
import { StoreHomeScreen } from '@repo/app'

export default function Page() {
  const router = useRouter()
  return (
    <StoreHomeScreen
      onOpenCart={() => router.push('/sepet')}
      onOpenCurrency={() => router.push('/yesil-para-altin')}
      onOpenItems={() => router.push('/item-pazari')}
      onOpenDepot={() => router.push('/otomasyon-ambar')}
      onOpenLanding={() => router.push('/tanitim')}
    />
  )
}
