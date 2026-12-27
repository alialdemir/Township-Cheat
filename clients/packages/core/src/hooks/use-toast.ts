'use client'

import { useToastController } from '@tamagui/toast'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface ShowToastOptions {
  message?: string
  duration?: number
  native?: boolean
}

export const useToast = () => {
  const controller = useToastController()

  const show = (type: ToastType, titleOrMessage: string, options?: ShowToastOptions) => {
    controller.show(titleOrMessage, {
      message: options?.message,
      duration: options?.duration ?? 4000,
      native: options?.native,
      customData: { preset: type },
    } as any)
  }

  return {
    success: (msg: string, opts?: ShowToastOptions) => show('success', msg, opts),
    error: (msg: string, opts?: ShowToastOptions) => show('error', msg, opts),
    warning: (msg: string, opts?: ShowToastOptions) => show('warning', msg, opts),
    info: (msg: string, opts?: ShowToastOptions) => show('info', msg, opts),
    hide: () => controller.hide(),
  }
}
