import { useRouter } from 'expo-router'
import { LandingScreen } from '@repo/app'

export default function Page() {
  const router = useRouter()
  return (
    <LandingScreen
      onGoStore={() => router.push('/magaza')}
      onDownloadApp={() => router.push('/tanitim')}
      onLogin={() => router.push('/magaza')}
    />
  )
}
