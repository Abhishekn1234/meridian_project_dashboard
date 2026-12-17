import { useCallback, useState, type ReactNode } from 'react'
import { useToast } from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import type { Project, ProjectDraft } from '@/types/project'
import { ArchiveProjectDialog } from '../components/ArchiveProjectDialog'
import { ProjectFormModal } from '../components/ProjectFormModal'
import { useProjects } from './useProjects'

export interface ProjectActionsApi {
  openCreate: () => void
  openEdit: (project: Project) => void
  requestArchive: (project: Project) => void
  requestBulkArchive: (projects: Project[]) => void
  /** Rendered once per screen so form and confirmation dialogs are shared. */
  dialogs: ReactNode
}

/**
 * Owns the create/edit form and archive confirmation so any screen can trigger them
 * without duplicating dialog state.
 */
export function useProjectActions(
  /** Called after an archive so a record screen can leave the removed project. */
  onArchived?: () => void,
): ProjectActionsApi {
  const { createProject, updateProject, archiveProject, archiveProjects } = useProjects()
  const { user } = useAuth()
  const { notify } = useToast()
  const actor = user?.name ?? 'You'

  const [form, setForm] = useState<{ open: boolean; project?: Project }>({ open: false })
  const [archiveTargets, setArchiveTargets] = useState<Project[] | null>(null)

  const closeForm = useCallback(() => setForm({ open: false }), [])
  const closeArchive = useCallback(() => setArchiveTargets(null), [])

  const handleSubmit = useCallback(
    (draft: ProjectDraft) => {
      if (form.project) {
        updateProject(form.project.id, draft, actor)
        notify({
          title: 'Project updated',
          description: `${draft.name} saved.`,
          tone: 'success',
        })
      } else {
        const created = createProject(draft, actor)
        notify({
          title: 'Project created',
          description: `${created.name} added as ${created.code}.`,
          tone: 'success',
        })
      }
      setForm({ open: false })
    },
    [form.project, updateProject, createProject, actor, notify],
  )

  const confirmArchive = useCallback(() => {
    if (!archiveTargets || archiveTargets.length === 0) return

    if (archiveTargets.length === 1) {
      archiveProject(archiveTargets[0].id, actor)
      notify({ title: 'Project archived', description: archiveTargets[0].name })
    } else {
      archiveProjects(
        archiveTargets.map((project) => project.id),
        actor,
      )
      notify({ title: `${archiveTargets.length} projects archived` })
    }

    setArchiveTargets(null)
    onArchived?.()
  }, [archiveTargets, archiveProject, archiveProjects, actor, notify, onArchived])

  const dialogs = (
    <>
      <ProjectFormModal
        open={form.open}
        project={form.project}
        onClose={closeForm}
        onSubmit={handleSubmit}
      />
      <ArchiveProjectDialog
        open={archiveTargets !== null}
        projects={archiveTargets ?? []}
        onClose={closeArchive}
        onConfirm={confirmArchive}
      />
    </>
  )

  return {
    openCreate: () => setForm({ open: true }),
    openEdit: (project) => setForm({ open: true, project }),
    requestArchive: (project) => setArchiveTargets([project]),
    requestBulkArchive: (projects) => setArchiveTargets(projects),
    dialogs,
  }
}
