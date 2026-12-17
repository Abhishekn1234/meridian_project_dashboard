import type { ProjectDraft } from '@/types/project'

export type DraftErrors = Partial<Record<keyof ProjectDraft, string>>

const MIN_NAME_LENGTH = 3

export function getTodayDateInputValue(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function validateProjectDraft(
  draft: ProjectDraft,
  existingTargetDate?: string,
): DraftErrors {
  const errors: DraftErrors = {}

  if (draft.name.trim().length < MIN_NAME_LENGTH) {
    errors.name = `Use at least ${MIN_NAME_LENGTH} characters.`
  }
  if (!draft.client.trim()) {
    errors.client = 'Enter the client this work is for.'
  }
  if (!draft.targetDate) {
    errors.targetDate = 'Enter a target date.'
  } else if (
    draft.targetDate < getTodayDateInputValue() &&
    draft.targetDate !== existingTargetDate
  ) {
    errors.targetDate = 'Target date cannot be before today.'
  }
  if (draft.description.trim().length > 600) {
    errors.description = 'Keep the description under 600 characters.'
  }

  return errors
}

export function hasDraftErrors(errors: DraftErrors): boolean {
  return Object.keys(errors).length > 0
}
