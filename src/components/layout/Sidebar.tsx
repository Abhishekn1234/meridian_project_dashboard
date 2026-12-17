import { LogOut } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Avatar, IconButton } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useProjects } from '@/features/projects/hooks/useProjects'
import { APP_NAME, WORKSPACE_PLAN } from '@/lib/constants'
import { cn } from '@/lib/cn'
import { NAV_ITEMS } from './navigation'

export interface SidebarContentProps {
  onNavigate?: () => void
}

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const { user, signOut } = useAuth()
  const { projects } = useProjects()
  const activeCount = projects.filter((project) => project.health !== 'complete').length

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b border-hairline px-3">
        <img src="/mark.svg" alt="" width={22} height={22} aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate font-display text-[13px] uppercase tracking-[0.08em] text-ink">
            {APP_NAME}
          </p>
          <p className="truncate text-[11.5px] text-ink-muted">{WORKSPACE_PLAN}</p>
        </div>
      </div>

      <nav aria-label="Main navigation" className="flex flex-1 flex-col gap-0.5 px-2 py-3">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex h-10 items-center gap-2.5 border-l-2 px-2 text-[13.5px] transition-colors',
                isActive
                  ? 'border-l-accent bg-accent-tint/60 font-semibold text-ink'
                  : 'border-l-transparent text-ink-soft hover:bg-plate hover:text-ink',
              )
            }
          >
            <item.icon size={16} aria-hidden="true" className="shrink-0" />
            <span className="flex-1">{item.label}</span>
            {item.to === '/projects' ? (
              <span className="numerals text-[11.5px] text-ink-muted">{activeCount}</span>
            ) : null}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-hairline px-2 py-2.5">
        <div className="flex items-center gap-2 px-1">
          <Avatar name={user?.name ?? 'Unknown user'} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink">
              {user?.name ?? 'Signed out'}
            </p>
            <p className="truncate text-[11.5px] text-ink-muted">{user?.role ?? 'No role'}</p>
          </div>
          <IconButton
            label="Sign out"
            size="sm"
            icon={<LogOut size={14} />}
            onClick={signOut}
          />
        </div>
      </div>
    </div>
  )
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-hairline bg-white lg:block">
      <SidebarContent />
    </aside>
  )
}
