import { Check } from 'lucide-react'
import { Checkbox } from '@/components/ui'
import { daysFromToday, formatDate } from '@/lib/format'
import { cn } from '@/lib/cn'
import type { Project } from '@/types/project'

export interface MilestoneProgressProps {
  project: Project
  className?: string
}

export function MilestoneProgress({ project, className }: MilestoneProgressProps) {
  const total = project.milestones.length
  const completed = project.milestones.filter((milestone) => milestone.completed).length
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="h-1 w-full max-w-28 bg-plate" role="presentation">
        <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
      </div>
      <span className="numerals shrink-0 text-[12.5px] text-ink-muted">
        <span className="font-semibold text-ink-soft">{completed}</span>/{total}
      </span>
    </div>
  )
}

export interface MilestoneListProps {
  project: Project
  onToggle?: (milestoneId: string) => void
  limit?: number
  className?: string
}

export function MilestoneList({
  project,
  onToggle,
  limit,
  className,
}: MilestoneListProps) {
  const milestones = limit ? project.milestones.slice(0, limit) : project.milestones

  if (milestones.length === 0) {
    return (
      <p className={cn('px-3 py-4 text-[13px] text-ink-muted', className)}>
        No milestones on this record.
      </p>
    )
  }

  return (
    <ul className={cn('divide-y divide-hairline', className)}>
      {milestones.map((milestone) => {
        const overdue = !milestone.completed && daysFromToday(milestone.dueDate) < 0
        const checkboxId = `milestone-${milestone.id}`

        return (
          <li key={milestone.id} className="flex items-start gap-2.5 px-3 py-2.5">
            <Checkbox
              id={checkboxId}
              className="mt-0.5"
              checked={milestone.completed}
              disabled={!onToggle}
              onChange={() => onToggle?.(milestone.id)}
              aria-label={`${milestone.completed ? 'Reopen' : 'Complete'} ${milestone.title}`}
            />
            <div className="min-w-0 flex-1">
              <label
                htmlFor={checkboxId}
                className={cn(
                  'block cursor-pointer text-[13px] leading-5',
                  milestone.completed
                    ? 'text-ink-muted line-through decoration-hairline-strong'
                    : 'font-medium text-ink',
                )}
              >
                {milestone.title}
              </label>
              <p className="numerals mt-0.5 text-[12.5px] text-ink-muted">
                {formatDate(milestone.dueDate)}
                {overdue ? (
                  <span className="ml-2 font-semibold text-warn">Overdue</span>
                ) : null}
              </p>
            </div>
            {milestone.completed ? (
              <Check size={14} aria-hidden="true" className="mt-1 shrink-0 text-ok" />
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
