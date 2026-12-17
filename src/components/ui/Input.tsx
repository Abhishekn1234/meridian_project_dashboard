import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: ReactNode
  trailing?: ReactNode
  invalid?: boolean
  /** Applied to the wrapping shell rather than the inner input. */
  shellClassName?: string
}

export function Input({
  leadingIcon,
  trailing,
  invalid = false,
  className,
  shellClassName,
  ...rest
}: InputProps) {
  return (
    <div
      className={cn(
        'well-face flex h-9 items-center gap-2 rounded-xs px-2.5 transition-colors',
        'focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/25',
        invalid && 'border-blocked/60',
        shellClassName,
      )}
    >
      {leadingIcon ? (
        <span className="flex shrink-0 items-center text-ink-muted">{leadingIcon}</span>
      ) : null}
      <input
        className={cn(
          'h-full w-full min-w-0 bg-transparent text-[13.5px] text-ink',
          'placeholder:text-ink-muted/80 focus:outline-none',
          className,
        )}
        {...rest}
      />
      {trailing}
    </div>
  )
}
