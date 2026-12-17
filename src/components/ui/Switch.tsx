import { cn } from '@/lib/cn'

export interface SwitchProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
}

export function Switch({ id, checked, onChange, label, description }: SwitchProps) {
  return (
    <div className="flex items-start justify-between gap-6 py-2.5">
      <div className="flex flex-col gap-0.5">
        <span id={`${id}-label`} className="text-[13.5px] font-medium text-ink">
          {label}
        </span>
        {description ? (
          <span className="text-[12.5px] leading-5 text-ink-muted">{description}</span>
        ) : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative mt-0.5 h-4.5 w-8 shrink-0 rounded-xs border transition-colors duration-150',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          checked
            ? 'border-accent bg-accent'
            : 'border-hairline-strong bg-plate hover:bg-hairline',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'absolute top-0.5 size-3 bg-white shadow-[0_1px_2px_rgba(0,23,31,0.35)] transition-[left] duration-150',
            checked ? 'left-4' : 'left-0.5',
          )}
        />
      </button>
    </div>
  )
}
