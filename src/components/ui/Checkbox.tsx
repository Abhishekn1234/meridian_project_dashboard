import type { InputHTMLAttributes, Ref } from 'react'
import { cn } from '@/lib/cn'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
  ref?: Ref<HTMLInputElement>
}

export function Checkbox({ label, className, id, ref, ...rest }: CheckboxProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <input
        ref={ref}
        id={id}
        type="checkbox"
        className="size-3.5 cursor-pointer rounded-xs border-hairline-strong accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        {...rest}
      />
      {label ? (
        <label htmlFor={id} className="cursor-pointer text-[13px] text-ink-soft">
          {label}
        </label>
      ) : null}
    </span>
  )
}
