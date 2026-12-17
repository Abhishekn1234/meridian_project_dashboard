import { createContext } from 'react'

export type ToastTone = 'default' | 'success' | 'danger'

export interface ToastInput {
  title: string
  description?: string
  tone?: ToastTone
}

export interface ToastContextValue {
  notify: (toast: ToastInput) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
