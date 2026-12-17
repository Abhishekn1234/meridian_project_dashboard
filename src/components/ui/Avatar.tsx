import { initials } from '@/lib/format'
import { cn } from '@/lib/cn'

export interface AvatarProps {
  name: string
  size?: 'sm' | 'md'
  className?: string
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xs border border-accent/15 bg-accent-tint font-semibold text-accent',
        size === 'sm' ? 'size-5 text-[10px]' : 'size-7 text-[11.5px]',
        className,
      )}
    >
      {initials(name)}
    </span>
  )
}
