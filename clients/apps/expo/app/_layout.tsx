import { Provider } from '@repo/app/provider'
import { providerContainer } from '../utils/provider-container'
import { Stack } from 'expo-router'

export default function Layout() {
  return (
    <Provider providerContainer={providerContainer} defaultTheme="light">
      <Stack />
    </Provider>
  )
}
