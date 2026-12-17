import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface SectionHeaderProps {
  title: string
  /** Supplementary count or range shown beside the title. */
  meta?: ReactNode
  action?: ReactNode
  className?: string
}

export function SectionHeader({ title, meta, action, className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-3 border-b border-hairline px-3 py-2.5',
        className,
      )}
    >
      <div className="flex items-baseline gap-2">
        <h2 className="font-display text-[15px] uppercase tracking-[0.03em] text-ink">
          {title}
        </h2>
        {meta ? (
          <span className="numerals text-[12.5px] text-ink-muted">{meta}</span>
        ) : null}
      </div>
      {action}
    </div>
  )
}
