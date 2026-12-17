import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 px-6 py-10 text-center',
        className,
      )}
    >
      {icon ? (
        <span className="mb-1 flex size-8 items-center justify-center rounded-xs border border-hairline bg-ground-dim text-ink-muted">
          {icon}
        </span>
      ) : null}
      <p className="text-[13.5px] font-semibold text-ink">{title}</p>
      {description ? (
        <p className="max-w-sm text-[12.5px] leading-5 text-ink-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
}
