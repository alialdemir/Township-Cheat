import { useEffect } from 'react'
import { Provider } from '@repo/app/provider'
import { providerContainer } from '../utils/provider-container'
import { Stack } from 'expo-router'
import { useFonts } from 'expo-font'
import * as SplashScreen from 'expo-splash-screen'

void SplashScreen.preventAutoHideAsync().catch(() => {})

export default function Layout() {
  const [loaded, error] = useFonts({
    DMSans_400Regular: require('../../next/public/fonts/DMSans-Variable.ttf'),
    DMSans_500Medium: require('../../next/public/fonts/DMSans-Variable.ttf'),
    DMSans_600SemiBold: require('../../next/public/fonts/DMSans-Variable.ttf'),
    DMSans_700Bold: require('../../next/public/fonts/DMSans-Variable.ttf'),
    JetBrainsMono_500Medium: require('../../next/public/fonts/JetBrainsMono-Variable.ttf'),
    JetBrainsMono_600SemiBold: require('../../next/public/fonts/JetBrainsMono-Variable.ttf'),
    JetBrainsMono_700Bold: require('../../next/public/fonts/JetBrainsMono-Variable.ttf'),
  })

  useEffect(() => {
    if (loaded || error) {
      void SplashScreen.hideAsync().catch(() => {})
    }
  }, [loaded, error])

  if (!loaded && !error) {
    return null
  }

  return (
    <Provider providerContainer={providerContainer} defaultTheme="light">
      <Stack screenOptions={{ headerShown: false }} />
    </Provider>
  )
}
