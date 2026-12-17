import { useCallback, useMemo, useState } from 'react'

export interface DraftForm<T> {
  draft: T
  dirty: boolean
  update: (patch: Partial<T>) => void
  /** Marks the current draft as the saved baseline. */
  commit: () => T
  /** Restores the saved baseline. */
  reset: () => void
}

/** Local edit buffer with dirty tracking — used by the settings forms. */
export function useDraftForm<T extends object>(initial: T): DraftForm<T> {
  const [saved, setSaved] = useState<T>(initial)
  const [draft, setDraft] = useState<T>(initial)

  const dirty = useMemo(
    () => JSON.stringify(saved) !== JSON.stringify(draft),
    [saved, draft],
  )

  const update = useCallback((patch: Partial<T>) => {
    setDraft((current) => ({ ...current, ...patch }))
  }, [])

  const commit = useCallback(() => {
    setSaved(draft)
    return draft
  }, [draft])

  const reset = useCallback(() => {
    setDraft(saved)
  }, [saved])

  return { draft, dirty, update, commit, reset }
}
