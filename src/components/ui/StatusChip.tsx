import { HEALTH_META, STAGE_META } from '@/lib/constants'
import { cn } from '@/lib/cn'
import type { Health, Stage } from '@/types/project'

export interface StatusChipProps {
  health: Health
  className?: string
}

/** Health state: square chip with a state dot. The only filled colour by state. */
export function StatusChip({ health, className }: StatusChipProps) {
  const meta = HEALTH_META[health]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap border px-1.5 py-1 text-[12px] font-semibold leading-none tracking-[0.01em]',
        meta.chipClass,
        className,
      )}
    >
      <span aria-hidden="true" className={cn('size-1.5', meta.dotClass)} />
      {meta.label}
    </span>
  )
}

export interface StageTagProps {
  stage: Stage
  className?: string
}

/** Stage is process position, not health — plain label, no colour fill. */
export function StageTag({ stage, className }: StageTagProps) {
  return (
    <span
      className={cn(
        'whitespace-nowrap text-[12.5px] font-semibold uppercase tracking-[0.06em] text-ink-soft',
        className,
      )}
    >
      {STAGE_META[stage].label}
    </span>
  )
}

export interface CountTagProps {
  value: number
  total?: number
  className?: string
}

/** Milestone completion, e.g. `6/9`. */
export function CountTag({ value, total, className }: CountTagProps) {
  return (
    <span className={cn('numerals text-[13px] text-ink-soft', className)}>
      <span className="font-semibold text-ink">{value}</span>
      {total !== undefined ? <span className="text-ink-muted">/{total}</span> : null}
    </span>
  )
}
