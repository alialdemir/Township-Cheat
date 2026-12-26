import type { Provider } from '@repo/core'
import { StoreService } from './store-service'

export const providerContainer: Provider = {
  storeProvider: new StoreService(),
}
