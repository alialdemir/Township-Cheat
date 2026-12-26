import { createContext, useContext } from 'react'
import type { IContainerService } from '../type'

export const LeServiceContext = createContext<IContainerService | null>(null)

export const useLeServices = () => {
  const ctx = useContext(LeServiceContext)
  if (!ctx) {
    throw new Error('ServiceProvider not found!')
  }
  return ctx
}
