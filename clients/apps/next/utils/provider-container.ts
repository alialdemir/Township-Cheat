'use client'

import type { Provider } from '@repo/core'
import { store } from './store-service'

export const providerContainer: Provider = {
  storeProvider: store,
}
