'use client'

import { isBackendEnabled, loginWithGameFile } from '../../lib/backend-api'
import { readFileAsText, saveSession } from '../../lib/catalog'
import { YStack } from 'tamagui'
import {
  LandingHeader,
  PageContainer,
  SectionTitle,
  LandingHero,
  HowItWorks,
  FAQSection,
  ConnectionWizard,
  TrustSection,
} from '@my/ui'
import { SiteFooter } from '../site-footer'

export const LandingPage = () => {
  return (
    <YStack flex={1} backgroundColor={'$background'}>
      <LandingHeader />

      <LandingHero
        isBackendEnabled={isBackendEnabled}
        loginWithGameFile={loginWithGameFile}
        readFileAsText={readFileAsText}
        saveSession={saveSession}
      />

      <HowItWorks />

      <ConnectionWizard
        isBackendEnabled={isBackendEnabled}
        loginWithGameFile={loginWithGameFile}
        readFileAsText={readFileAsText}
        saveSession={saveSession}
      />

      <TrustSection />

      <PageContainer>
        <YStack id="sss" paddingVertical="$7" gap="$4">
          <SectionTitle
            eyebrow="YARDIM"
            title="Sıkça sorulan sorular"
            description="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz."
          />
          <FAQSection />
        </YStack>
      </PageContainer>

      <SiteFooter />
    </YStack>
  )
}
