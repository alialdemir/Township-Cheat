import type { StoreProvider } from '@repo/core'

export class LocalStore implements StoreProvider {
  async getStore<T>(key: string): Promise<T | undefined> {
    try {
      const jsonValue = localStorage.getItem(key)
      return jsonValue != null ? (JSON.parse(jsonValue) as T) : undefined
    } catch (error) {
      console.error('Error retrieving value:', error)
      return undefined
    }
  }

  async setStore<T>(key: string, value: T): Promise<void> {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error saving value:', error)
    }
  }

  async deleteStore(key: string): Promise<void> {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Error removing value:', error)
    }
  }
}

export const store = new LocalStore()
