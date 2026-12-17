import { useEffect, useState, type FormEvent } from 'react'
import { Button, Field, Input, Modal, Select, Textarea } from '@/components/ui'
import { HEALTH_OPTIONS, STAGE_OPTIONS, TEAM_MEMBERS } from '@/lib/constants'
import type { Health, Project, ProjectDraft, Stage } from '@/types/project'
import {
  getTodayDateInputValue,
  hasDraftErrors,
  validateProjectDraft,
  type DraftErrors,
} from '../validation'

const EMPTY_DRAFT: ProjectDraft = {
  name: '',
  client: '',
  owner: TEAM_MEMBERS[0],
  stage: 'discovery',
  health: 'on-track',
  targetDate: '',
  description: '',
}

const FORM_ID = 'project-form'

export interface ProjectFormModalProps {
  open: boolean
  project?: Project
  onClose: () => void
  onSubmit: (draft: ProjectDraft) => void
}

export function ProjectFormModal({
  open,
  project,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const [draft, setDraft] = useState<ProjectDraft>(EMPTY_DRAFT)
  const [errors, setErrors] = useState<DraftErrors>({})

  useEffect(() => {
    if (!open) return

    setDraft(
      project
        ? {
            name: project.name,
            client: project.client,
            owner: project.owner,
            stage: project.stage,
            health: project.health,
            targetDate: project.targetDate,
            description: project.description,
          }
        : EMPTY_DRAFT,
    )
    setErrors({})
  }, [open, project])

  const update = (patch: Partial<ProjectDraft>) => {
    setDraft((current) => ({ ...current, ...patch }))
    setErrors((current) => {
      const next = { ...current }
      Object.keys(patch).forEach((key) => {
        delete next[key as keyof DraftErrors]
      })
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateProjectDraft(draft, project?.targetDate)
    setErrors(nextErrors)
    if (hasDraftErrors(nextErrors)) return

    onSubmit({
      ...draft,
      name: draft.name.trim(),
      client: draft.client.trim(),
      description: draft.description.trim(),
    })
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={project ? 'Edit project' : 'New project'}
      description={
        project
          ? `Changes are recorded against ${project.code}.`
          : 'The record is added to the portfolio and the activity register.'
      }
      widthClassName="max-w-2xl"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID}>
            {project ? 'Save changes' : 'Create project'}
          </Button>
        </>
      }
    >
      <form
        id={FORM_ID}
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-3.5"
      >
        <Field id="project-name" label="Project name" error={errors.name} required>
          <Input
            id="project-name"
            value={draft.name}
            invalid={Boolean(errors.name)}
            placeholder="Atlas Claims Portal"
            onChange={(event) => update({ name: event.target.value })}
          />
        </Field>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <Field id="project-client" label="Client" error={errors.client} required>
            <Input
              id="project-client"
              value={draft.client}
              invalid={Boolean(errors.client)}
              placeholder="Northgate Insurance"
              onChange={(event) => update({ client: event.target.value })}
            />
          </Field>

          <Field id="project-owner" label="Owner">
            <Select
              id="project-owner"
              value={draft.owner}
              onChange={(event) => update({ owner: event.target.value })}
            >
              {TEAM_MEMBERS.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </Select>
          </Field>

          <Field id="project-stage" label="Stage">
            <Select
              id="project-stage"
              value={draft.stage}
              onChange={(event) => update({ stage: event.target.value as Stage })}
            >
              {STAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field id="project-health" label="Health">
            <Select
              id="project-health"
              value={draft.health}
              onChange={(event) => update({ health: event.target.value as Health })}
            >
              {HEALTH_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            id="project-target"
            label="Target date"
            error={errors.targetDate}
            required
          >
            <Input
              id="project-target"
              type="date"
              min={getTodayDateInputValue()}
              value={draft.targetDate}
              invalid={Boolean(errors.targetDate)}
              onChange={(event) => update({ targetDate: event.target.value })}
            />
          </Field>
        </div>

        <Field
          id="project-description"
          label="Description"
          error={errors.description}
          hint="Stored on the record and shown on the project overview."
        >
          <Textarea
            id="project-description"
            value={draft.description}
            invalid={Boolean(errors.description)}
            placeholder="What is in scope for this engagement?"
            onChange={(event) => update({ description: event.target.value })}
          />
        </Field>
      </form>
    </Modal>
  )
}
