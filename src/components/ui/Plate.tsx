import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

export type PlateTone = 'raised' | 'flat'

export interface PlateProps extends HTMLAttributes<HTMLDivElement> {
  /** `raised` is the brushed aluminium faceplate; `flat` is a hairline outline. */
  tone?: PlateTone
  padded?: boolean
}

export function Plate({
  tone = 'raised',
  padded = false,
  className,
  children,
  ...rest
}: PlateProps) {
  return (
    <div
      className={cn(
        'rounded-xs',
        tone === 'raised' ? 'plate-face' : 'border border-hairline bg-white',
        padded && 'p-4',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
