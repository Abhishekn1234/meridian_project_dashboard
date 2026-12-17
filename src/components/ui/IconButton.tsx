import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type IconButtonVariant = 'plain' | 'outline'

const VARIANTS: Record<IconButtonVariant, string> = {
  plain: 'border-transparent text-ink-soft hover:bg-plate hover:text-ink',
  outline: 'border-plate-edge bg-white text-ink-soft hover:border-hairline-strong hover:text-ink',
}

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name; also used as the tooltip. */
  label: string
  icon: ReactNode
  variant?: IconButtonVariant
  size?: 'sm' | 'md'
  active?: boolean
}

export function IconButton({
  label,
  icon,
  variant = 'plain',
  size = 'md',
  active = false,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={active || undefined}
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xs border transition-colors duration-100',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'disabled:cursor-not-allowed disabled:opacity-45',
        size === 'sm' ? 'size-6' : 'size-8',
        VARIANTS[variant],
        active && 'bg-accent-tint text-accent hover:bg-accent-tint',
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  )
}
