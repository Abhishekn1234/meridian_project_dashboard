import type { NotificationSettings } from '../types'

export const TIMEZONE_OPTIONS = [
  'Europe/London',
  'Europe/Berlin',
  'Europe/Lisbon',
  'America/New_York',
  'America/Chicago',
  'Asia/Singapore',
  'Australia/Sydney',
] as const

export const NOTIFICATION_FIELDS: {
  id: keyof NotificationSettings
  label: string
  description: string
}[] = [
  {
    id: 'weeklyDigest',
    label: 'Weekly portfolio digest',
    description: 'One message each Monday with counts by health and stage.',
  },
  {
    id: 'blockedAlerts',
    label: 'Blocked project alerts',
    description: 'Notify when a project health is set to Blocked.',
  },
  {
    id: 'milestoneAlerts',
    label: 'Milestone due alerts',
    description: 'Notify two days before a milestone due date.',
  },
  {
    id: 'archiveConfirmations',
    label: 'Archive confirmations',
    description: 'Ask for confirmation before a record is archived.',
  },
]
