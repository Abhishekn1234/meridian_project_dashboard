import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface FieldProps {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export function Field({
  id,
  label,
  hint,
  error,
  required = false,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label
        htmlFor={id}
        className="text-[12.5px] font-semibold tracking-[0.02em] text-ink-soft"
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-0.5 text-blocked">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-[12.5px] text-blocked">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-[12.5px] text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
