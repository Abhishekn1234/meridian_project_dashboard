import { Button, Modal } from '@/components/ui'
import type { Project } from '@/types/project'

export interface ArchiveProjectDialogProps {
  open: boolean
  projects: readonly Project[]
  onClose: () => void
  onConfirm: () => void
}

export function ArchiveProjectDialog({
  open,
  projects,
  onClose,
  onConfirm,
}: ArchiveProjectDialogProps) {
  const count = projects.length
  const preview = projects.slice(0, 3).map((project) => project.name)
  const remainder = count - preview.length

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={count > 1 ? `Archive ${count} projects` : 'Archive project'}
      widthClassName="max-w-md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            {count > 1 ? 'Archive projects' : 'Archive project'}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <p className="text-[13.5px] leading-6 text-ink-soft">
          Archived records leave the portfolio and stop counting toward the metrics.
          Activity history is retained.
        </p>
        <ul className="flex flex-col gap-1 border border-hairline bg-ground-dim px-3 py-2">
          {preview.map((name) => (
            <li key={name} className="truncate text-[13px] font-medium text-ink">
              {name}
            </li>
          ))}
          {remainder > 0 ? (
            <li className="text-[12.5px] text-ink-muted">and {remainder} more</li>
          ) : null}
        </ul>
      </div>
    </Modal>
  )
}
