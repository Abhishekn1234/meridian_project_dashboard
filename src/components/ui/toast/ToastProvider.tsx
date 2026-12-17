import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { createId } from '@/lib/id'
import { cn } from '@/lib/cn'
import {
  ToastContext,
  type ToastContextValue,
  type ToastInput,
  type ToastTone,
} from './toast-context'

interface ToastRecord extends ToastInput {
  id: string
}

const TONE_BORDER: Record<ToastTone, string> = {
  default: 'border-l-hairline-strong',
  success: 'border-l-ok',
  danger: 'border-l-blocked',
}

const DISMISS_AFTER_MS = 4200

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([])
  const timers = useRef<number[]>([])

  const notify = useCallback((input: ToastInput) => {
    const record: ToastRecord = { tone: 'default', ...input, id: createId('toast') }
    setToasts((current) => [...current, record])

    const timer = window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== record.id))
    }, DISMISS_AFTER_MS)
    timers.current.push(timer)
  }, [])

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const value = useMemo<ToastContextValue>(() => ({ notify }), [notify])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-72 flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              'plate-face pointer-events-auto rounded-xs border-l-2 px-3 py-2.5',
              TONE_BORDER[toast.tone ?? 'default'],
            )}
          >
            <p className="text-[13px] font-semibold text-ink">{toast.title}</p>
            {toast.description ? (
              <p className="mt-0.5 text-[12.5px] leading-5 text-ink-muted">
                {toast.description}
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
