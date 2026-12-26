'use client'

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export type ToastItem = {
  id: string
  type: ToastType
  title: string
  message?: string
  duration: number
}

type ShowToastOptions = {
  message?: string
  duration?: number
}

type ToastApi = {
  show: (type: ToastType, titleOrMessage: string, options?: ShowToastOptions) => void
  success: (msg: string, opts?: ShowToastOptions) => void
  error: (msg: string, opts?: ShowToastOptions) => void
  warning: (msg: string, opts?: ShowToastOptions) => void
  info: (msg: string, opts?: ShowToastOptions) => void
  hide: (id?: string) => void
  toasts: ToastItem[]
}

const ToastContext = createContext<ToastApi | null>(null)

const titles: Record<ToastType, string> = {
  success: 'Success',
  error: 'Error',
  warning: 'Warning',
  info: 'Info',
}

export const ToastStateProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const hide = useCallback((id?: string) => {
    setToasts((prev) => (id ? prev.filter((t) => t.id !== id) : prev.slice(1)))
  }, [])

  const show = useCallback((type: ToastType, titleOrMessage: string, options?: ShowToastOptions) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const item: ToastItem = {
      id,
      type,
      title: options?.message ? titleOrMessage : titles[type],
      message: options?.message ?? titleOrMessage,
      duration: options?.duration ?? 4000,
    }
    setToasts((prev) => [...prev, item])
    if (item.duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, item.duration)
    }
  }, [])

  const value = useMemo<ToastApi>(
    () => ({
      show,
      success: (msg, opts) => show('success', msg, opts),
      error: (msg, opts) => show('error', msg, opts),
      warning: (msg, opts) => show('warning', msg, opts),
      info: (msg, opts) => show('info', msg, opts),
      hide,
      toasts,
    }),
    [show, hide, toasts]
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export const useToastContext = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('ToastStateProvider not found')
  return ctx
}
