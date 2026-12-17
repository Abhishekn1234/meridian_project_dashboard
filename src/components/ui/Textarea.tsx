import type { TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
}

export function Textarea({ invalid = false, className, ...rest }: TextareaProps) {
  return (
    <textarea
      className={cn(
        'well-face min-h-24 w-full resize-y rounded-xs px-2.5 py-2 text-[13.5px] leading-6 text-ink',
        'placeholder:text-ink-muted/80 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/25',
        invalid && 'border-blocked/60',
        className,
      )}
      {...rest}
    />
  )
}
