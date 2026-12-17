import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState, Skeleton } from '@/components/ui'
import { formatDateTime, formatRelativeTime } from '@/lib/format'
import { cn } from '@/lib/cn'
import type { ActivityEvent } from '@/types/project'

export interface ActivityListProps {
  events: readonly ActivityEvent[]
  limit?: number
  loading?: boolean
  emptyState?: ReactNode
  className?: string
}

function describeEvent(event: ActivityEvent): string {
  if (event.kind === 'created') return 'created this record'
  if (event.kind === 'archived') return 'archived this record'
  return `changed ${event.field.toLowerCase()}`
}

/** Field-level change records: who changed which stored field, from what to what. */
export function ActivityList({
  events,
  limit,
  loading = false,
  emptyState,
  className,
}: ActivityListProps) {
  if (loading) {
    return (
      <ul className={cn('divide-y divide-hairline', className)}>
        {Array.from({ length: 5 }).map((_, index) => (
          <li key={index} className="px-3 py-3">
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="mt-2 h-3 w-2/3" />
          </li>
        ))}
      </ul>
    )
  }

  const visible = limit ? events.slice(0, limit) : events

  if (visible.length === 0) {
    return (
      <div className={className}>
        {emptyState ?? <EmptyState title="No activity recorded" />}
      </div>
    )
  }

  return (
    <ul className={cn('divide-y divide-hairline', className)}>
      {visible.map((event) => (
        <li key={event.id} className="px-3 py-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <Link
              to={`/projects/${event.projectId}?tab=activity`}
              className="truncate text-[13px] font-semibold text-accent underline-offset-2 hover:underline"
            >
              {event.projectName}
            </Link>
            <time
              dateTime={event.at}
              title={formatDateTime(event.at)}
              className="numerals shrink-0 text-[12px] text-ink-muted"
            >
              {formatRelativeTime(event.at)}
            </time>
          </div>

          <p className="mt-1 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[12px] leading-5 text-ink-muted">
            <span className="font-medium text-ink-soft">{event.actor}</span>
            <span>{describeEvent(event)}</span>
            {event.kind !== 'created' && event.kind !== 'archived' ? (
              <>
                <span className="line-through">{event.previousValue}</span>
                <ArrowRight size={11} aria-hidden="true" className="shrink-0" />
                <span className="font-medium text-ink">{event.nextValue}</span>
              </>
            ) : null}
          </p>
        </li>
      ))}
    </ul>
  )
}
