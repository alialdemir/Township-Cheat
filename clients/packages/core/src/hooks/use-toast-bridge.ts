import { useEffect } from 'react'
import { useToast } from './use-toast'
import { toastEmitter } from '../utils/toastEmitter'

export const useToastBridge = () => {
  const toast = useToast()

  useEffect(() => {
    toastEmitter.setListener(({ type, message }) => {
      toast[type](message)
    })
    return () => toastEmitter.clearListener()
  }, [])
}
