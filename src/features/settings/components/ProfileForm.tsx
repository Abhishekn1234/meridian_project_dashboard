import { useState, type FormEvent } from 'react'
import { SectionHeader } from '@/components/layout/SectionHeader'
import { Field, Input } from '@/components/ui'
import { validateEmail } from '@/features/auth/validation'
import { useDraftForm } from '@/hooks/useDraftForm'
import type { ProfileSettings } from '../types'
import { FormActions } from './FormActions'

export interface ProfileFormProps {
  initial: ProfileSettings
  onSave: (next: ProfileSettings) => void
}

export function ProfileForm({ initial, onSave }: ProfileFormProps) {
  const { draft, dirty, update, commit, reset } = useDraftForm(initial)
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = {
      name: draft.name.trim().length < 2 ? 'Enter your full name.' : undefined,
      email: validateEmail(draft.email),
    }
    setErrors(nextErrors)
    if (nextErrors.name || nextErrors.email) return

    const next = { name: draft.name.trim(), email: draft.email.trim() }
    commit()
    onSave(next)
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xs border border-hairline bg-white"
    >
      <SectionHeader title="Profile" />
      <div className="grid gap-3.5 px-3.5 py-4 sm:grid-cols-2">
        <Field id="profile-name" label="Full name" error={errors.name} required>
          <Input
            id="profile-name"
            value={draft.name}
            invalid={Boolean(errors.name)}
            autoComplete="name"
            onChange={(event) => update({ name: event.target.value })}
          />
        </Field>
        <Field id="profile-email" label="Work email" error={errors.email} required>
          <Input
            id="profile-email"
            type="email"
            value={draft.email}
            invalid={Boolean(errors.email)}
            autoComplete="email"
            onChange={(event) => update({ email: event.target.value })}
          />
        </Field>
      </div>
      <FormActions dirty={dirty} onDiscard={reset} />
    </form>
  )
}
