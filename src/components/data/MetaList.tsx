import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface MetaItem {
  label: string
  value: ReactNode
}

export interface MetaListProps {
  items: readonly MetaItem[]
  className?: string
}

/** Stored record fields shown as one alignment strip. */
export function MetaList({ items, className }: MetaListProps) {
  return (
    <dl className={cn('grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4', className)}>
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-col gap-0.5">
          <dt className="text-[12.5px] uppercase tracking-[0.06em] text-ink-muted">
            {item.label}
          </dt>
          <dd className="truncate text-[13.5px] font-medium text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
