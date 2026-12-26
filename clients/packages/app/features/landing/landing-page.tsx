'use client'

import { useEffect, useState } from 'react'
import { Core } from '@my/ui'
import { ConnectGame } from './components/connect-game'
import { DownloadSection } from './components/download'
import { Faq } from './components/faq'
import { Footer } from './components/footer'
import { Header } from './components/header'
import { Hero } from './components/hero'
import { HowItWorks } from './components/how-it-works'
import { Security } from './components/security'
import { Toast } from './components/toast'
import { useLandingSections } from './use-landing-sections'

export const LandingPage = () => {
  const { refs, goTo } = useLandingSections()
  const [file, setFile] = useState<string | null>(null)

  useEffect(() => {
    if (!file) return
    const timer = setTimeout(() => setFile(null), 3000)
    return () => clearTimeout(timer)
  }, [file])

  return (
    <Core.YStack className="w-full bg-surface">
      <Header goTo={goTo} />
      <Hero goTo={goTo} />
      <HowItWorks sectionRef={refs.how} />
      <ConnectGame
        sectionRef={refs.connect}
        onDownload={() => goTo('download')}
      />
      <DownloadSection
        sectionRef={refs.download}
        onSelect={setFile}
      />
      <Security sectionRef={refs.security} />
      <Faq sectionRef={refs.faq} />
      <Footer />
      {file && <Toast file={file} />}
    </Core.YStack>
  )
}
