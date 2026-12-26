import { Provider } from '@repo/app/provider'
import { providerContainer } from '../utils/provider-container'
import '../public/tamagui.generated.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider providerContainer={providerContainer}>{children}</Provider>
      </body>
    </html>
  )
}
