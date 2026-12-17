import type { ReactNode } from 'react'
import { ToastProvider } from '@/components/ui'
import { AuthProvider } from '@/features/auth'
import { ProjectsProvider } from '@/features/projects'
import { SettingsProvider } from '@/features/settings'

/** Session, preferences and data providers wrapped around the whole router. */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <SettingsProvider>
          <ProjectsProvider>{children}</ProjectsProvider>
        </SettingsProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
