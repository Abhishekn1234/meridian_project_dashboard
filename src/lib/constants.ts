import type { Health, Stage } from '@/types/project'

export const APP_NAME = 'Meridian'
export const WORKSPACE_NAME = 'Meridian Delivery'
export const WORKSPACE_PLAN = 'Operations workspace'

interface HealthMeta {
  label: string
  /** Small square dot rendered beside the label. */
  dotClass: string
  textClass: string
  chipClass: string
  /** Sort weight — most urgent first. */
  weight: number
}

export const HEALTH_META: Record<Health, HealthMeta> = {
  blocked: {
    label: 'Blocked',
    dotClass: 'bg-blocked',
    textClass: 'text-blocked',
    chipClass: 'border-blocked/30 bg-blocked-tint text-blocked',
    weight: 0,
  },
  'at-risk': {
    label: 'At risk',
    dotClass: 'bg-warn',
    textClass: 'text-warn',
    chipClass: 'border-warn/30 bg-warn-tint text-warn',
    weight: 1,
  },
  'on-track': {
    label: 'On track',
    dotClass: 'bg-ok',
    textClass: 'text-ok',
    chipClass: 'border-ok/25 bg-ok-tint text-ok',
    weight: 2,
  },
  complete: {
    label: 'Complete',
    dotClass: 'bg-ink-muted',
    textClass: 'text-ink-muted',
    chipClass: 'border-hairline bg-plate text-ink-muted',
    weight: 3,
  },
}

export const HEALTH_OPTIONS: { value: Health; label: string }[] = (
  Object.keys(HEALTH_META) as Health[]
).map((value) => ({ value, label: HEALTH_META[value].label }))

export const STAGE_META: Record<Stage, { label: string; weight: number }> = {
  discovery: { label: 'Discovery', weight: 0 },
  delivery: { label: 'Delivery', weight: 1 },
  review: { label: 'Review', weight: 2 },
  complete: { label: 'Complete', weight: 3 },
}

export const STAGE_OPTIONS: { value: Stage; label: string }[] = (
  Object.keys(STAGE_META) as Stage[]
).map((value) => ({ value, label: STAGE_META[value].label }))

export const PAGE_SIZE_OPTIONS = [8, 15, 25] as const

export const DEFAULT_PAGE_SIZE = 8

export const TEAM_MEMBERS = [
  'Ana Ferreira',
  'Dominic Uche',
  'Priya Raman',
  'Lars Bergström',
  'Mei Tan',
  'Sofia Almeida',
] as const
