import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export interface AuthLayoutProps {
  title: string
  description: string
  children: ReactNode
  footer: ReactNode
  className?: string
}

/** Standalone form plate — no marketing panel beside it. */
export function AuthLayout({
  title,
  description,
  children,
  footer,
  className,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-ground">
      <div className="h-0.5 w-full bg-accent" aria-hidden="true" />

      <div className="flex flex-1 items-center justify-center px-4 py-10">
        <div className={cn('w-full max-w-[420px]', className)}>
          <div className="mb-5 flex items-center gap-2.5">
            <img src="/mark.svg" alt="" width={28} height={28} aria-hidden="true" />
            <div>
              <p className="font-display text-[15px] uppercase tracking-[0.08em] text-ink">
                Meridian
              </p>
              <p className="text-[12px] text-ink-muted">Project operations console</p>
            </div>
          </div>

          <div className="plate-face rounded-xs">
            <div className="border-b border-plate-edge px-5 py-4">
              <h1 className="font-display text-[19px] uppercase tracking-[0.02em] text-ink">
                {title}
              </h1>
              <p className="mt-1 text-[12.5px] leading-5 text-ink-muted">{description}</p>
            </div>
            <div className="px-5 py-4">{children}</div>
          </div>

          <div className="mt-4 text-center text-[13px] text-ink-muted">{footer}</div>
        </div>
      </div>

      <div className="border-t border-hairline px-5 py-3">
        <p className="text-center text-[12px] text-ink-muted">
          Authorised users only. Access is recorded against the workspace.
        </p>
      </div>
    </div>
  )
}
