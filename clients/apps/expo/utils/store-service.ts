import * as SecureStore from 'expo-secure-store'
import type { StoreProvider } from '@my/core'

export class StoreService implements StoreProvider {
  async getStore<T>(key: string): Promise<T | undefined> {
    try {
      const jsonValue = await SecureStore.getItemAsync(key)
      return jsonValue != null ? JSON.parse(jsonValue) : undefined
    } catch (error) {
      console.error('Error retrieving value:', error)
      return undefined
    }
  }

  async setStore<T>(key: string, value: T): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value)
      await SecureStore.setItemAsync(key, jsonValue)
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

export const store = new StoreService()
