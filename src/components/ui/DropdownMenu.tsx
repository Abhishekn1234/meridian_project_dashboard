import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useOnClickOutside } from '@/hooks/useOnClickOutside'
import { cn } from '@/lib/cn'

export interface DropdownItem {
  id: string
  label: string
  onSelect: () => void
  tone?: 'default' | 'danger'
  disabled?: boolean
}

export interface DropdownMenuProps {
  items: DropdownItem[]
  trigger: ReactNode
  /** Accessible name for the trigger and the menu. */
  triggerLabel: string
  triggerClassName?: string
  align?: 'start' | 'end'
  menuClassName?: string
}

export function DropdownMenu({
  items,
  trigger,
  triggerLabel,
  triggerClassName,
  align = 'end',
  menuClassName,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setOpen(false), [])

  useOnClickOutside(rootRef, close, open)

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('keydown', onKeyDown)
    menuRef.current
      ?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')
      ?.focus()

    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, close])

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={triggerLabel}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          'inline-flex items-center rounded-xs border border-transparent transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          triggerClassName,
        )}
      >
        {trigger}
      </button>

      {open ? (
        <div
          ref={menuRef}
          role="menu"
          aria-label={triggerLabel}
          className={cn(
            'absolute z-40 mt-1 min-w-44 rounded-xs border border-hairline-strong bg-white py-1',
            'shadow-[0_12px_32px_-10px_rgba(0,23,31,0.35)]',
            align === 'end' ? 'right-0' : 'left-0',
            menuClassName,
          )}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              onClick={() => {
                close()
                item.onSelect()
              }}
              className={cn(
                'flex w-full items-center px-3 py-1.5 text-left text-[13px] transition-colors',
                'disabled:cursor-not-allowed disabled:opacity-45',
                item.tone === 'danger'
                  ? 'text-blocked hover:bg-blocked-tint'
                  : 'text-ink-soft hover:bg-plate hover:text-ink',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
