import { useState, type FormEvent } from 'react'
import { SectionHeader } from '@/components/layout/SectionHeader'
import { Field, Input, Select } from '@/components/ui'
import { STAGE_OPTIONS } from '@/lib/constants'
import { useDraftForm } from '@/hooks/useDraftForm'
import type { Stage } from '@/types/project'
import { TIMEZONE_OPTIONS } from '../data/options'
import type { WorkspaceSettings } from '../types'
import { FormActions } from './FormActions'

export interface WorkspaceFormProps {
  initial: WorkspaceSettings
  onSave: (next: WorkspaceSettings) => void
}

export function WorkspaceForm({ initial, onSave }: WorkspaceFormProps) {
  const { draft, dirty, update, commit, reset } = useDraftForm(initial)
  const [errors, setErrors] = useState<{ name?: string }>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (draft.name.trim().length < 2) {
      setErrors({ name: 'Enter a workspace name.' })
      return
    }

    setErrors({})
    const next = { ...draft, name: draft.name.trim() }
    commit()
    onSave(next)
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xs border border-hairline bg-white"
    >
      <SectionHeader title="Workspace" />
      <div className="grid gap-3.5 px-3.5 py-4 sm:grid-cols-2">
        <Field
          id="workspace-name"
          label="Workspace name"
          error={errors.name}
          hint="Shown in the top bar and on exported reports."
          required
        >
          <Input
            id="workspace-name"
            value={draft.name}
            invalid={Boolean(errors.name)}
            onChange={(event) => update({ name: event.target.value })}
          />
        </Field>

        <Field id="workspace-timezone" label="Timezone">
          <Select
            id="workspace-timezone"
            value={draft.timezone}
            onChange={(event) => update({ timezone: event.target.value })}
          >
            {TIMEZONE_OPTIONS.map((zone) => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          id="workspace-stage"
          label="Default stage for new records"
          hint="Applied when a project is created without a stage."
        >
          <Select
            id="workspace-stage"
            value={draft.defaultStage}
            onChange={(event) => update({ defaultStage: event.target.value as Stage })}
          >
            {STAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <FormActions dirty={dirty} onDiscard={reset} />
    </form>
  )
}
