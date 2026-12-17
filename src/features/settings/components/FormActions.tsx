import { Button } from '@/components/ui'

export interface FormActionsProps {
  dirty: boolean
  onDiscard: () => void
}

/** Save is enabled only once a field changes; discard appears with it. */
export function FormActions({ dirty, onDiscard }: FormActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2 border-t border-hairline px-3.5 py-2.5">
      {dirty ? (
        <Button type="button" variant="ghost" size="sm" onClick={onDiscard}>
          Discard changes
        </Button>
      ) : null}
      <Button type="submit" size="sm" disabled={!dirty}>
        Save changes
      </Button>
    </div>
  )
}
