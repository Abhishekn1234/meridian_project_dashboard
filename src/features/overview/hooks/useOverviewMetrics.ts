import { useMemo } from 'react'
import { daysFromToday } from '@/lib/format'
import type { Project } from '@/types/project'

export interface OverviewMetrics {
  activeProjects: number
  blockedProjects: number
  dueWithinSevenDays: number
  completedRecently: number
  /** Earliest-due blocked project, shown as the exception strip. */
  attentionProject?: Project
}

const COMPLETION_WINDOW_DAYS = 30
const DUE_SOON_WINDOW_DAYS = 7

export function useOverviewMetrics(projects: Project[]): OverviewMetrics {
  return useMemo(() => {
    const active = projects.filter((project) => project.health !== 'complete')
    const blocked = active
      .filter((project) => project.health === 'blocked')
      .sort((a, b) => a.targetDate.localeCompare(b.targetDate))

    const dueSoon = active.filter((project) => {
      const days = daysFromToday(project.targetDate)
      return days >= 0 && days <= DUE_SOON_WINDOW_DAYS
    })

    const completedRecently = projects.filter((project) => {
      if (project.health !== 'complete') return false
      const days = daysFromToday(project.updatedAt)
      return days <= 0 && Math.abs(days) <= COMPLETION_WINDOW_DAYS
    })

    return {
      activeProjects: active.length,
      blockedProjects: blocked.length,
      dueWithinSevenDays: dueSoon.length,
      completedRecently: completedRecently.length,
      attentionProject: blocked[0],
    }
  }, [projects])
}
