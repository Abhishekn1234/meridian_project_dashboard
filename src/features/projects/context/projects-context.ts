import { createContext } from 'react'
import type { ActivityEvent, Project, ProjectDraft } from '@/types/project'

export interface ProjectsContextValue {
  projects: Project[]
  events: ActivityEvent[]
  loading: boolean
  getProject: (id: string) => Project | undefined
  createProject: (draft: ProjectDraft, actor: string) => Project
  updateProject: (id: string, draft: ProjectDraft, actor: string) => void
  archiveProject: (id: string, actor: string) => void
  archiveProjects: (ids: string[], actor: string) => void
  toggleMilestone: (projectId: string, milestoneId: string, actor: string) => void
}

export const ProjectsContext = createContext<ProjectsContextValue | null>(null)
