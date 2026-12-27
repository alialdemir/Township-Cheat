import './globals.css'
import { criticalCss } from './critical-css'
import type { Metadata } from 'next'
import { NextTamaguiProvider } from 'app/provider/NextTamaguiProvider'
import { providerContainer } from '../utils/provider-container'
import { RuntimeEnvScript } from '../utils/runtime-env'

export const metadata: Metadata = {
  title: 'Township Market — Township',
  description: 'Township kaynaklarını güvenle seç ve hesabına gönder.',
  icons: '/favicon.ico',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <RuntimeEnvScript />
        <style dangerouslySetInnerHTML={{ __html: criticalCss }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Karla:wght@400;700&family=Source+Serif+4:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <NextTamaguiProvider providerContainer={providerContainer}>
          {children}
        </NextTamaguiProvider>
      </body>
    </html>
  )
}
