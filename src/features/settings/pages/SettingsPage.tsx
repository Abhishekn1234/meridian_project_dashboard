import { useMemo, useState } from 'react'
import { SectionHeader } from '@/components/layout/SectionHeader'
import { PageHeader } from '@/components/layout/PageHeader'
import { Skeleton, Tabs, useToast } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { NotificationsForm } from '../components/NotificationsForm'
import { ProfileForm } from '../components/ProfileForm'
import { WorkspaceForm } from '../components/WorkspaceForm'
import { useSettings } from '../hooks/useSettings'
import type { AppSettings, ProfileSettings } from '../types'

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'workspace', label: 'Workspace' },
  { id: 'notifications', label: 'Notifications' },
]

export function SettingsPage() {
  const { user } = useAuth()
  const { settings, loading, save } = useSettings()
  const { notify } = useToast()
  const [tab, setTab] = useState('profile')
  useDocumentTitle('Settings')

  const profileInitial = useMemo<ProfileSettings>(
    () => ({
      name: settings.profile.name || user?.name || '',
      email: settings.profile.email || user?.email || '',
    }),
    [settings.profile, user],
  )

  const persist = (patch: Partial<AppSettings>, message: string) => {
    save({ ...settings, ...patch })
    notify({ title: message, tone: 'success' })
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Settings"
        description="Workspace preferences for this console."
      />

      <Tabs items={TABS} value={tab} onChange={setTab} label="Settings sections" />

      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        className="flex max-w-5xl flex-col gap-5"
      >
        {tab === 'profile' ? (
          <ProfileForm
            initial={profileInitial}
            onSave={(next) => persist({ profile: next }, 'Profile saved')}
          />
        ) : null}

        {tab === 'workspace' ? (
          <>
            <WorkspaceForm
              initial={settings.workspace}
              onSave={(next) => persist({ workspace: next }, 'Workspace settings saved')}
            />
            <div className="rounded-xs border border-hairline bg-white">
              <SectionHeader title="Data" />
              <p className="px-3.5 py-3 text-[13px] leading-6 text-ink-soft">
                This console stores records in memory for the current session.
                Connect a projects service in{' '}
                <code className="rounded-xs bg-plate px-1 py-0.5 text-[12.5px]">
                  features/projects/services
                </code>{' '}
                to persist them.
              </p>
            </div>
          </>
        ) : null}

        {tab === 'notifications' ? (
          <NotificationsForm
            initial={settings.notifications}
            onSave={(next) => persist({ notifications: next }, 'Notification preferences saved')}
          />
        ) : null}
      </div>
    </div>
  )
}
