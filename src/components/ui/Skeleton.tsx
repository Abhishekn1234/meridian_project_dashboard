import { cn } from '@/lib/cn'

export interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-xs bg-plate', className)}
    />
  )
}

export interface SkeletonRowsProps {
  rows?: number
  columns: number
  className?: string
}

/** Placeholder rows used while a table or list is loading. */
export function SkeletonRows({ rows = 5, columns, className }: SkeletonRowsProps) {
  return (
    <div className={cn('divide-y divide-hairline', className)} aria-hidden="true">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-4 px-3 py-3">
          {Array.from({ length: columns }).map((__, columnIndex) => (
            <Skeleton
              key={columnIndex}
              className={cn('h-3', columnIndex === 0 ? 'w-1/3' : 'w-1/6')}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
