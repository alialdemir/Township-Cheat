type ToastType = 'success' | 'error' | 'warning' | 'info'

type ToastEvent = {
  type: ToastType
  message: string
}

type Listener = (event: ToastEvent) => void

let listener: Listener | null = null

const emit = (type: ToastType, message: string) => listener?.({ type, message })

export const toastEmitter = {
  success: (message: string) => emit('success', message),
  error: (message: string) => emit('error', message),
  warning: (message: string) => emit('warning', message),
  info: (message: string) => emit('info', message),
  setListener: (fn: Listener) => {
    listener = fn
  },
  clearListener: () => {
    listener = null
  },
}
