import * as SecureStore from 'expo-secure-store'
import type { StoreProvider } from '@repo/core'

export class StoreService implements StoreProvider {
  async getStore<T>(key: string): Promise<T | undefined> {
    try {
      const jsonValue = await SecureStore.getItemAsync(key)
      return jsonValue != null ? (JSON.parse(jsonValue) as T) : undefined
    } catch (error) {
      console.error('Error retrieving value:', error)
      return undefined
    }
  }

  async setStore<T>(key: string, value: T): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error saving value:', error)
    }
  }

  async deleteStore(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key)
    } catch (error) {
      console.error('Error removing value:', error)
    }
  }
}
