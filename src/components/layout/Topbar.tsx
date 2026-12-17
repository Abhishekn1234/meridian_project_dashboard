import { ChevronDown, ChevronRight, Menu } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Avatar, DropdownMenu, IconButton } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useSettings } from '@/features/settings'
import { WORKSPACE_NAME } from '@/lib/constants'
import { getSectionLabel } from './navigation'

export interface TopbarProps {
  onOpenNav: () => void
}

export function Topbar({ onOpenNav }: TopbarProps) {
  const { user, signOut } = useAuth()
  const { settings } = useSettings()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const workspaceName = settings.workspace.name || WORKSPACE_NAME

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-hairline bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:h-16 lg:px-8 2xl:px-10">
      <IconButton
        label="Open navigation"
        icon={<Menu size={16} />}
        className="lg:hidden"
        onClick={onOpenNav}
      />

      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-[12.5px]">
        <span className="hidden truncate text-ink-muted sm:block">{workspaceName}</span>
        <ChevronRight
          size={12}
          aria-hidden="true"
          className="hidden shrink-0 text-hairline-strong sm:block"
        />
        <span className="truncate font-semibold text-ink">{getSectionLabel(pathname)}</span>
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <DropdownMenu
          triggerLabel="Account menu"
          align="end"
          triggerClassName="gap-2 rounded-xs border border-transparent py-1 pl-1 pr-1.5 hover:bg-plate"
          trigger={
            <>
              <Avatar name={user?.name ?? 'Unknown user'} size="sm" />
              <span className="hidden max-w-32 truncate text-[13px] font-medium text-ink sm:block">
                {user?.name ?? 'Signed out'}
              </span>
              <ChevronDown size={13} aria-hidden="true" className="text-ink-muted" />
            </>
          }
          items={[
            {
              id: 'settings',
              label: 'Settings',
              onSelect: () => navigate('/settings'),
            },
            {
              id: 'sign-out',
              label: 'Sign out',
              tone: 'danger',
              onSelect: signOut,
            },
          ]}
        />
      </div>
    </header>
  )
}
