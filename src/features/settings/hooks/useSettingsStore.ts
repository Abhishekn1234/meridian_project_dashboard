import { useCallback, useEffect, useState } from 'react'
import { WORKSPACE_NAME } from '@/lib/constants'
import type { AppSettings } from '../types'

const STORAGE_KEY = 'meridian.settings'

export const DEFAULT_SETTINGS: AppSettings = {
  profile: { name: '', email: '' },
  workspace: { name: WORKSPACE_NAME, timezone: 'Europe/London', defaultStage: 'discovery' },
  notifications: {
    weeklyDigest: true,
    blockedAlerts: true,
    milestoneAlerts: true,
    archiveConfirmations: false,
  },
}

/** Workspace preferences persisted to local storage (mock for a real settings endpoint). */
export function useSettingsStore() {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppSettings>
        setSettings({
          profile: { ...DEFAULT_SETTINGS.profile, ...parsed.profile },
          workspace: { ...DEFAULT_SETTINGS.workspace, ...parsed.workspace },
          notifications: { ...DEFAULT_SETTINGS.notifications, ...parsed.notifications },
        })
      }
    } catch {
      // A corrupt payload falls back to defaults.
    } finally {
      setLoading(false)
    }
  }, [])

  const save = useCallback((next: AppSettings) => {
    setSettings(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Persistence is best-effort in this demo workspace.
    }
  }, [])

  return { settings, loading, save }
}
