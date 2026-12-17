import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { HEALTH_META, STAGE_META } from '@/lib/constants'
import { formatShortDate } from '@/lib/format'
import { createId } from '@/lib/id'
import type { ActivityEvent, Project, ProjectDraft } from '@/types/project'
import { SEED_EVENTS, SEED_PROJECTS } from '@/features/projects/data/seed-projects'
import { ProjectsContext, type ProjectsContextValue } from './projects-context'

const LOAD_DELAY_MS = 380
const FIRST_PROJECT_NUMBER = 1043

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>([])
  const [events, setEvents] = useState<ActivityEvent[]>([])
  const [loading, setLoading] = useState(true)
  const projectNumber = useRef(FIRST_PROJECT_NUMBER)

  useEffect(() => {
    let active = true
    const timer = window.setTimeout(() => {
      if (!active) return
      setProjects(SEED_PROJECTS)
      setEvents(SEED_EVENTS)
      setLoading(false)
    }, LOAD_DELAY_MS)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [])

  const logEvent = useCallback((entry: Omit<ActivityEvent, 'id' | 'at'>) => {
    setEvents((current) => [
      { ...entry, id: createId('evt'), at: new Date().toISOString() },
      ...current,
    ])
  }, [])

  const createProject = useCallback(
    (draft: ProjectDraft, actor: string): Project => {
      projectNumber.current += 1
      const now = new Date().toISOString()
      const project: Project = {
        ...draft,
        id: createId('prj'),
        code: `PRJ-${projectNumber.current}`,
        startDate: now.slice(0, 10),
        milestones: [],
        updatedAt: now,
      }

      setProjects((current) => [project, ...current])
      logEvent({
        projectId: project.id,
        projectName: project.name,
        actor,
        kind: 'created',
        field: 'Record',
        previousValue: '',
        nextValue: 'Created',
      })

      return project
    },
    [logEvent],
  )

  const updateProject = useCallback(
    (id: string, draft: ProjectDraft, actor: string) => {
      const target = projects.find((project) => project.id === id)
      if (!target) return

      setProjects((current) =>
        current.map((project) =>
          project.id === id
            ? { ...project, ...draft, updatedAt: new Date().toISOString() }
            : project,
        ),
      )

      type Change = Pick<
        ActivityEvent,
        'projectId' | 'projectName' | 'actor' | 'kind' | 'field' | 'previousValue' | 'nextValue'
      >
      const changes: Change[] = []
      const base = { projectId: id, projectName: draft.name, actor }

      if (target.health !== draft.health) {
        changes.push({
          ...base,
          kind: 'health',
          field: 'Health',
          previousValue: HEALTH_META[target.health].label,
          nextValue: HEALTH_META[draft.health].label,
        })
      }
      if (target.stage !== draft.stage) {
        changes.push({
          ...base,
          kind: 'stage',
          field: 'Stage',
          previousValue: STAGE_META[target.stage].label,
          nextValue: STAGE_META[draft.stage].label,
        })
      }
      if (target.owner !== draft.owner) {
        changes.push({
          ...base,
          kind: 'owner',
          field: 'Owner',
          previousValue: target.owner,
          nextValue: draft.owner,
        })
      }
      if (target.targetDate !== draft.targetDate) {
        changes.push({
          ...base,
          kind: 'date',
          field: 'Target date',
          previousValue: formatShortDate(target.targetDate),
          nextValue: formatShortDate(draft.targetDate),
        })
      }

      changes.forEach(logEvent)
    },
    [projects, logEvent],
  )

  const archiveProject = useCallback(
    (id: string, actor: string) => {
      const target = projects.find((project) => project.id === id)
      if (!target) return

      setProjects((current) => current.filter((project) => project.id !== id))
      logEvent({
        projectId: id,
        projectName: target.name,
        actor,
        kind: 'archived',
        field: 'Record',
        previousValue: 'Active',
        nextValue: 'Archived',
      })
    },
    [projects, logEvent],
  )

  const archiveProjects = useCallback(
    (ids: string[], actor: string) => {
      const targets = projects.filter((project) => ids.includes(project.id))
      if (targets.length === 0) return

      setProjects((current) => current.filter((project) => !ids.includes(project.id)))
      targets.forEach((project) => {
        logEvent({
          projectId: project.id,
          projectName: project.name,
          actor,
          kind: 'archived',
          field: 'Record',
          previousValue: 'Active',
          nextValue: 'Archived',
        })
      })
    },
    [projects, logEvent],
  )

  const toggleMilestone = useCallback(
    (projectId: string, milestoneId: string, actor: string) => {
      const target = projects.find((project) => project.id === projectId)
      const milestone = target?.milestones.find((item) => item.id === milestoneId)
      if (!target || !milestone) return

      const completed = !milestone.completed
      setProjects((current) =>
        current.map((project) =>
          project.id === projectId
            ? {
                ...project,
                updatedAt: new Date().toISOString(),
                milestones: project.milestones.map((item) =>
                  item.id === milestoneId ? { ...item, completed } : item,
                ),
              }
            : project,
        ),
      )

      logEvent({
        projectId,
        projectName: target.name,
        actor,
        kind: 'milestone',
        field: milestone.title,
        previousValue: completed ? 'Open' : 'Completed',
        nextValue: completed ? 'Completed' : 'Open',
      })
    },
    [projects, logEvent],
  )

  const getProject = useCallback(
    (id: string) => projects.find((project) => project.id === id),
    [projects],
  )

  const value = useMemo<ProjectsContextValue>(
    () => ({
      projects,
      events,
      loading,
      getProject,
      createProject,
      updateProject,
      archiveProject,
      archiveProjects,
      toggleMilestone,
    }),
    [
      projects,
      events,
      loading,
      getProject,
      createProject,
      updateProject,
      archiveProject,
      archiveProjects,
      toggleMilestone,
    ],
  )

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}
