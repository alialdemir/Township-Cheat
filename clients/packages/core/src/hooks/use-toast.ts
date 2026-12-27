'use client'

import { toast } from '@tamagui/toast'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface ShowToastOptions {
  message?: string
  duration?: number
  native?: boolean
}

const TYPE_TITLES: Record<ToastType, string> = {
  success: '✅ Success',
  error: '❌ Error',
  warning: '⚠️ Warning',
  info: 'ℹ️ Info',
}

/**
 * Tamagui v3 toast API (`toast` global + `<Toast />` root).
 * Same public surface as LangueEdu's useToast so callers do not change.
 */
export const useToast = () => {
  const show = (type: ToastType, titleOrMessage: string, options?: ShowToastOptions) => {
    const title = options?.message ? titleOrMessage : TYPE_TITLES[type]
    const description = options?.message ?? titleOrMessage
    const config = {
      description,
      duration: options?.duration ?? 4000,
    }

    switch (type) {
      case 'error':
        toast.error(title, config)
        break
      case 'warning':
        toast.warning(title, config)
        break
      case 'info':
        toast.info(title, config)
        break
      default:
        toast.success(title, config)
    }
  }

  return {
    success: (msg: string, opts?: ShowToastOptions) => show('success', msg, opts),
    error: (msg: string, opts?: ShowToastOptions) => show('error', msg, opts),
    warning: (msg: string, opts?: ShowToastOptions) => show('warning', msg, opts),
    info: (msg: string, opts?: ShowToastOptions) => show('info', msg, opts),
    hide: () => toast.dismiss(),
  }
}
