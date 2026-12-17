import { Search, X } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/cn'
import { IconButton } from './IconButton'
import { Input } from './Input'

export interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  /** Visually hidden label for assistive technology. */
  label: string
  placeholder?: string
  className?: string
}

export function SearchInput({
  value,
  onChange,
  label,
  placeholder = 'Search',
  className,
}: SearchInputProps) {
  const id = useId()

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Input
        id={id}
        type="search"
        value={value}
        placeholder={placeholder}
        leadingIcon={<Search size={14} />}
        onChange={(event) => onChange(event.target.value)}
        shellClassName="w-80"
        trailing={
          value ? (
            <IconButton
              label="Clear search"
              size="sm"
              icon={<X size={13} />}
              onClick={() => onChange('')}
            />
          ) : null
        }
      />
    </div>
  )
}
