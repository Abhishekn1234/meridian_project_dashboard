import { useRef, type KeyboardEvent } from 'react'
import { cn } from '@/lib/cn'

export interface TabItem {
  id: string
  label: string
  count?: number
}

export interface TabsProps {
  items: readonly TabItem[]
  value: string
  onChange: (id: string) => void
  label: string
  className?: string
}

export function Tabs({ items, value, onChange, label, className }: TabsProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % items.length
        : (index - 1 + items.length) % items.length
    onChange(items[nextIndex].id)
    buttonRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn('flex items-center gap-5 border-b border-hairline', className)}
    >
      {items.map((item, index) => {
        const selected = item.id === value
        return (
          <button
            key={item.id}
            ref={(node) => {
              buttonRefs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={selected}
            aria-controls={`panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              '-mb-px flex items-center gap-1.5 border-b-2 pb-1.5 pt-0.5 text-[13px] transition-colors',
              'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent',
              selected
                ? 'border-accent font-semibold text-ink'
                : 'border-transparent text-ink-muted hover:border-hairline-strong hover:text-ink-soft',
            )}
          >
            {item.label}
            {item.count !== undefined ? (
              <span className="numerals text-[11.5px] text-ink-muted">{item.count}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
