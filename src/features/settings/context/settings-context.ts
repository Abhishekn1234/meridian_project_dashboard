import { createContext } from 'react'
import type { AppSettings } from '../types'

export interface SettingsContextValue {
  settings: AppSettings
  loading: boolean
  save: (next: AppSettings) => void
}

export const SettingsContext = createContext<SettingsContextValue | null>(null)
