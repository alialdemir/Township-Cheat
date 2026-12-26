'use client'

import { useRouter } from 'next/navigation'
import { LandingScreen } from '@repo/app'

export default function Page() {
  const router = useRouter()
  return (
    <LandingScreen
      onGoStore={() => router.push('/magaza')}
      onDownloadApp={() => {
        // Frontend-only placeholder: real download endpoint wired later.
        window.open('/tanitim#indir', '_self')
      }}
      onLogin={() => router.push('/magaza')}
    />
  )
}
