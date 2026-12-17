import { Link } from 'react-router-dom'
import { Plate } from '@/components/ui'
import { cn } from '@/lib/cn'

export interface MetricCell {
  id: string
  label: string
  value: number
  /** Reporting window the count covers. */
  window: string
  to?: string
  tone?: 'default' | 'blocked'
}

export interface MetricStripProps {
  cells: readonly MetricCell[]
}

/** One engraved plate with divided cells — the numbers share a baseline. */
export function MetricStrip({ cells }: MetricStripProps) {
  return (
    <Plate
      tone="raised"
      className="grid grid-cols-2 divide-x divide-plate-edge overflow-hidden sm:grid-cols-4 lg:grid-cols-[1.15fr_1fr_1fr_1fr]"
    >
      {cells.map((cell) => {
        const content = (
          <>
            <span className="text-[13px] font-semibold uppercase tracking-[0.05em] text-ink-soft">
              {cell.label}
            </span>
            <span
              className={cn(
                'numerals font-display leading-none',
                cell.tone === 'blocked' ? 'text-[34px] text-blocked' : 'text-[27px] text-ink',
              )}
            >
              {cell.value}
            </span>
            <span className="text-[12.5px] text-ink-muted">{cell.window}</span>
          </>
        )

        const className =
          'flex min-h-24 flex-col items-start justify-between gap-1 px-4 py-3 text-left transition-colors'

        return cell.to ? (
          <Link
            key={cell.id}
            to={cell.to}
            className={cn(className, 'hover:bg-plate/70')}
          >
            {content}
          </Link>
        ) : (
          <div key={cell.id} className={className}>
            {content}
          </div>
        )
      })}
    </Plate>
  )
}
