const dayMonth: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short' }
const dayMonthYear: Intl.DateTimeFormatOptions = {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
}

const DAY_MS = 86_400_000

/** `12 Mar 2026` */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', dayMonthYear).format(new Date(iso))
}

/** `12 Mar` */
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', dayMonth).format(new Date(iso))
}

/** `12 Mar 2026, 09:40` */
export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    ...dayMonthYear,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date(iso))
}

/** Whole days between two ISO dates. Negative when `iso` is in the past. */
export function daysFromToday(iso: string, now: Date = new Date()): number {
  const target = new Date(iso)
  return Math.round((startOfDay(target).getTime() - startOfDay(now).getTime()) / DAY_MS)
}

/** `Today`, `Tomorrow`, `in 6 days`, `4 days late` */
export function formatDueLabel(iso: string, now: Date = new Date()): string {
  const days = daysFromToday(iso, now)
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  if (days === -1) return '1 day late'
  if (days < 0) return `${Math.abs(days)} days late`
  return `in ${days} days`
}

/** `12m ago`, `5h ago`, `3d ago`, then an absolute date. */
export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const diff = now.getTime() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return formatShortDate(iso)
}

/** `pluralize(1, 'event')` → `1 event`, `pluralize(3, 'event')` → `3 events` */
export function pluralize(count: number, singular: string, plural?: string): string {
  return `${count} ${count === 1 ? singular : (plural ?? `${singular}s`)}`
}

/** `Ana Ferreira` → `AF` */
export function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}
