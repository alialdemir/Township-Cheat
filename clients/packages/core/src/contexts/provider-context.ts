import { createContext, useContext } from 'react'
import { Provider, StoreProvider } from '../type/providers'

const defaultStore: StoreProvider = {
  getStore: async <T>(key: string) => undefined,
  setStore: async <T>(key: string, value: T) => {},
  deleteStore: async (key: string) => {},
}

export const LeProviderContext = createContext<Provider>({
  storeProvider: defaultStore,
})

export const useLeProviders = (): Provider => {
  const ctx = useContext(LeProviderContext)
  if (!ctx) {
    throw new Error('LeProviderContext not found')
  }

  return ctx
}
