'use client'

import type { Provider } from '@my/core'
import { store } from './store-service'

export const providerContainer: Provider = {
  storeProvider: store,
}
