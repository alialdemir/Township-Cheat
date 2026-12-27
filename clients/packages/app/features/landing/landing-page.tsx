'use client'

import { useEffect, useState } from 'react'
import { Common, Core, Landing } from '@my/ui'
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
      <Landing.LandingHeader goTo={goTo} />
      <Landing.Hero goTo={goTo} />
      <Landing.HowItWorks sectionRef={refs.how} />
      <Landing.ConnectGame
        sectionRef={refs.connect}
        onDownload={() => goTo('download')}
      />
      <Landing.DownloadSection
        sectionRef={refs.download}
        onSelect={setFile}
      />
      <Landing.Security sectionRef={refs.security} />
      <Landing.Faq sectionRef={refs.faq} />
      <Landing.Footer backgroundClassName="bg-surface" />
      {file && <Common.Toast file={file} />}
    </Core.YStack>
  )
}
