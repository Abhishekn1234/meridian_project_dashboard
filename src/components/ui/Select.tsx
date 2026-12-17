import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean
}

export function Select({ invalid = false, className, children, ...rest }: SelectProps) {
  return (
    <div
      className={cn(
        'well-face relative flex h-9 items-center rounded-xs transition-colors',
        'focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/25',
        invalid && 'border-blocked/60',
        className,
      )}
    >
      <select
        className="h-full w-full cursor-pointer appearance-none bg-transparent pl-2.5 pr-7 text-[13.5px] text-ink focus:outline-none"
        {...rest}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        size={14}
        className="pointer-events-none absolute right-2 text-ink-muted"
      />
    </div>
  )
}
