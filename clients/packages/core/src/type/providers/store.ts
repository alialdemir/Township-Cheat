export interface StoreProvider {
  getStore<T>(key: string): Promise<T | undefined>
  setStore<T>(key: string, value: T): Promise<void>
  deleteStore(key: string): Promise<void>
}
