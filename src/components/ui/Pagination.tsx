import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PAGE_SIZE_OPTIONS } from '@/lib/constants'
import { cn } from '@/lib/cn'
import { IconButton } from './IconButton'

export interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  total: number
  pageSize: number
  onPageSizeChange?: (pageSize: number) => void
  /** Noun used in the result count, e.g. `projects`. */
  itemLabel?: string
  className?: string
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  total,
  pageSize,
  onPageSizeChange,
  itemLabel = 'results',
  className,
}: PaginationProps) {
  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, total)

  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-3 py-2',
        className,
      )}
    >
      <p className="numerals text-[12.5px] text-ink-muted">
        <span className="font-semibold text-ink-soft">
          {rangeStart}–{rangeEnd}
        </span>{' '}
        of {total} {itemLabel}
      </p>

      <div className="flex items-center gap-3">
        {onPageSizeChange ? (
          <label className="flex items-center gap-1.5 text-[12.5px] text-ink-muted">
            Rows
            <select
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              className="h-6 rounded-xs border border-hairline bg-white px-1 text-[12.5px] text-ink-soft focus:border-accent focus:outline-none"
            >
              {PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <div className="flex items-center gap-1.5">
          <IconButton
            label="Previous page"
            size="sm"
            variant="outline"
            icon={<ChevronLeft size={14} />}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          />
          <span className="numerals min-w-16 text-center text-[12.5px] text-ink-soft">
            {page} / {Math.max(pageCount, 1)}
          </span>
          <IconButton
            label="Next page"
            size="sm"
            variant="outline"
            icon={<ChevronRight size={14} />}
            disabled={page >= pageCount}
            onClick={() => onPageChange(page + 1)}
          />
        </div>
      </div>
    </div>
  )
}
