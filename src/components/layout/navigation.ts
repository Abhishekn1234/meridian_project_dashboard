import { FolderKanban, LayoutDashboard, Settings } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  /** Only mark exact paths active (used for the overview root route). */
  end?: boolean
}

export const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/settings', label: 'Settings', icon: Settings },
]

/** Breadcrumb label for the current route. */
export function getSectionLabel(pathname: string): string {
  if (pathname === '/') return 'Overview'
  if (pathname.startsWith('/projects')) {
    return pathname === '/projects' ? 'Projects' : 'Project detail'
  }
  if (pathname.startsWith('/settings')) return 'Settings'
  return 'Page not found'
}
