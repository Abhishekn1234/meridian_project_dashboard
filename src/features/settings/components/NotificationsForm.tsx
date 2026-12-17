import type { FormEvent } from 'react'
import { SectionHeader } from '@/components/layout/SectionHeader'
import { Switch } from '@/components/ui'
import { useDraftForm } from '@/hooks/useDraftForm'
import { NOTIFICATION_FIELDS } from '../data/options'
import type { NotificationSettings } from '../types'
import { FormActions } from './FormActions'

export interface NotificationsFormProps {
  initial: NotificationSettings
  onSave: (next: NotificationSettings) => void
}

export function NotificationsForm({ initial, onSave }: NotificationsFormProps) {
  const { draft, dirty, update, commit, reset } = useDraftForm(initial)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    commit()
    onSave(draft)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xs border border-hairline bg-white"
    >
      <SectionHeader title="Notifications" />
      <div className="divide-y divide-hairline px-3.5 py-1">
        {NOTIFICATION_FIELDS.map((field) => (
          <Switch
            key={field.id}
            id={`notification-${field.id}`}
            label={field.label}
            description={field.description}
            checked={draft[field.id]}
            onChange={(checked) => update({ [field.id]: checked } as Partial<NotificationSettings>)}
          />
        ))}
      </div>
      <FormActions dirty={dirty} onDiscard={reset} />
    </form>
  )
}
