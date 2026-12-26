import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Provider } from '@repo/app/provider'
import { providerContainer } from '../utils/provider-container'
import '../public/tamagui.generated.css'
import './globals.css'

const dmSans = localFont({
  src: [
    {
      path: '../public/fonts/DMSans-Variable.ttf',
      style: 'normal',
    },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

const jetbrainsMono = localFont({
  src: [
    {
      path: '../public/fonts/JetBrainsMono-Variable.ttf',
      style: 'normal',
    },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
})

export const metadata: Metadata = {
  title: 'Township Market',
  description: 'Township için Yeşil Para, Altın ve oyun içi item mağazası.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className={dmSans.className}>
        <Provider providerContainer={providerContainer} defaultTheme="light">
          {children}
        </Provider>
      </body>
    </html>
  )
}
