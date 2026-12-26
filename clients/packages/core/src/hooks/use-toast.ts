import { useToastContext } from '../contexts/toast-context'

export interface ShowToastOptions {
  message?: string
  duration?: number
  native?: boolean
}

export const useToast = () => {
  const toast = useToastContext()

  return {
    success: (msg: string, opts?: ShowToastOptions) => toast.success(msg, opts),
    error: (msg: string, opts?: ShowToastOptions) => toast.error(msg, opts),
    warning: (msg: string, opts?: ShowToastOptions) => toast.warning(msg, opts),
    info: (msg: string, opts?: ShowToastOptions) => toast.info(msg, opts),
    hide: (id?: string) => toast.hide(id),
  }
}
