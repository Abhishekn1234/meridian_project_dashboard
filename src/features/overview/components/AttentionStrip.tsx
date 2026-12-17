import { Link } from 'react-router-dom'
import { StageTag, StatusChip } from '@/components/ui'
import { formatDate, formatDueLabel } from '@/lib/format'
import type { Project } from '@/types/project'

export interface AttentionStripProps {
  project: Project
}

/** The single exception raised above the working region. */
export function AttentionStrip({ project }: AttentionStripProps) {
  return (
    <div className="plate-face flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xs border-l-2 border-l-accent px-3.5 py-2.5">
      <StatusChip health={project.health} />
      <Link
        to={`/projects/${project.id}`}
        className="min-w-0 truncate text-[14px] font-semibold text-ink underline-offset-2 hover:text-accent hover:underline"
      >
        {project.name}
      </Link>
      <StageTag stage={project.stage} />
      <span className="text-[12.5px] text-ink-muted">{project.owner}</span>
      <span className="numerals text-[12.5px] text-ink-muted">
        Target {formatDate(project.targetDate)}
      </span>
      <span className="numerals text-[12.5px] font-semibold text-warn">
        {formatDueLabel(project.targetDate)}
      </span>
      <Link
        to={`/projects/${project.id}`}
        className="ml-auto inline-flex h-7 items-center rounded-xs border border-plate-edge bg-white px-2.5 text-[13px] font-medium text-ink transition-colors hover:border-hairline-strong hover:bg-ground-dim"
      >
        Open project
      </Link>
    </div>
  )
}
