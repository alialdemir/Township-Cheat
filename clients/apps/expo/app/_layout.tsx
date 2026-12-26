import { Provider } from '@repo/app/provider'
import { Stack } from 'expo-router'

export default function Layout() {
  return (
    <Provider>
      <Stack />
    </Provider>
  )
}
