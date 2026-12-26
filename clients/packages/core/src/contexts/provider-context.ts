import { createContext, useContext } from 'react'
import type { Provider, StoreProvider } from '../type'

const defaultStore: StoreProvider = {
  getStore: async <T>(_key: string) => undefined as T | undefined,
  setStore: async <T>(_key: string, _value: T) => {},
  deleteStore: async (_key: string) => {},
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
