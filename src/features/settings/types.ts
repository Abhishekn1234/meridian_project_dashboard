import type { Stage } from '@/types/project'

export interface ProfileSettings {
  name: string
  email: string
}

export interface WorkspaceSettings {
  name: string
  timezone: string
  defaultStage: Stage
}

export interface NotificationSettings {
  weeklyDigest: boolean
  blockedAlerts: boolean
  milestoneAlerts: boolean
  archiveConfirmations: boolean
}

export interface AppSettings {
  profile: ProfileSettings
  workspace: WorkspaceSettings
  notifications: NotificationSettings
}
