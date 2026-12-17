import { useMemo, type ReactNode } from 'react'
import { useSettingsStore } from '../hooks/useSettingsStore'
import { SettingsContext, type SettingsContextValue } from './settings-context'

export function SettingsProvider({ children }: { children: ReactNode }) {
  const { settings, loading, save } = useSettingsStore()

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, loading, save }),
    [settings, loading, save],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}
