import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import { Checkbox, EmptyState, SkeletonRows } from '@/components/ui'
import { cn } from '@/lib/cn'

export type SortDirection = 'asc' | 'desc'

export interface SortState {
  key: string
  direction: SortDirection
}

export interface DataColumn<T> {
  id: string
  header: string
  align?: 'left' | 'right'
  sortable?: boolean
  width?: string
  headerClassName?: string
  cellClassName?: string
  cell: (row: T) => ReactNode
}

export interface DataTableProps<T extends { id: string }> {
  /** Accessible table name. */
  label: string
  columns: readonly DataColumn<T>[]
  rows: readonly T[]
  loading?: boolean
  density?: 'compact' | 'default'
  sort?: SortState | null
  onSortChange?: (key: string) => void
  selectable?: boolean
  selectedIds?: readonly string[]
  onSelectionChange?: (ids: string[]) => void
  emptyState?: ReactNode
  isRowEmphasized?: (row: T) => boolean
  rowClassName?: (row: T) => string
}

const HEADER_CELL =
  'sticky top-0 z-10 bg-white px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.07em] text-ink-muted'

export function DataTable<T extends { id: string }>({
  label,
  columns,
  rows,
  loading = false,
  density = 'default',
  sort = null,
  onSortChange,
  selectable = false,
  selectedIds = [],
  onSelectionChange,
  emptyState,
  isRowEmphasized,
  rowClassName,
}: DataTableProps<T>) {
  const headerCheckbox = useRef<HTMLInputElement>(null)
  const allSelected = rows.length > 0 && selectedIds.length === rows.length
  const someSelected = selectedIds.length > 0 && !allSelected
  const columnCount = columns.length + (selectable ? 1 : 0)
  const cellSpacing = density === 'compact' ? 'py-1' : 'py-1.5'

  useEffect(() => {
    if (headerCheckbox.current) headerCheckbox.current.indeterminate = someSelected
  }, [someSelected])

  const toggleAll = () => {
    onSelectionChange?.(allSelected ? [] : rows.map((row) => row.id))
  }

  const toggleRow = (id: string) => {
    onSelectionChange?.(
      selectedIds.includes(id)
        ? selectedIds.filter((selected) => selected !== id)
        : [...selectedIds, id],
    )
  }

  return (
    <div className="scroll-thin overflow-x-auto">
      <table
        aria-label={label}
        className="w-full min-w-[720px] border-collapse text-left align-middle"
      >
        <thead>
          <tr className="border-b border-hairline">
            {selectable ? (
              <th scope="col" className={cn(HEADER_CELL, 'w-9 pr-0')}>
                <Checkbox
                  ref={headerCheckbox}
                  checked={allSelected}
                  onChange={toggleAll}
                  aria-label="Select all rows"
                />
              </th>
            ) : null}
            {columns.map((column) => {
              const active = sort?.key === column.id
              return (
                <th
                  key={column.id}
                  scope="col"
                  style={column.width ? { width: column.width } : undefined}
                  aria-sort={
                    active
                      ? sort?.direction === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : undefined
                  }
                  className={cn(
                    HEADER_CELL,
                    column.align === 'right' && 'text-right',
                    column.headerClassName,
                  )}
                >
                  {column.sortable && onSortChange ? (
                    <button
                      type="button"
                      onClick={() => onSortChange(column.id)}
                      className={cn(
                        'inline-flex items-center gap-1 uppercase tracking-[0.07em] transition-colors hover:text-ink-soft',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                        active && 'text-ink',
                        column.align === 'right' && 'flex-row-reverse',
                      )}
                    >
                      {column.header}
                      {active ? (
                        sort?.direction === 'asc' ? (
                          <ArrowUp size={11} aria-hidden="true" />
                        ) : (
                          <ArrowDown size={11} aria-hidden="true" />
                        )
                      ) : (
                        <ChevronsUpDown
                          size={11}
                          aria-hidden="true"
                          className="text-ink-muted/50"
                        />
                      )}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              )
            })}
          </tr>
        </thead>

        <tbody className="divide-y divide-hairline">
          {loading ? (
            <tr>
              <td colSpan={columnCount} className="p-0">
                <SkeletonRows rows={6} columns={columns.length} />
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={columnCount} className="p-0">
                {emptyState ?? <EmptyState title="No records" />}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const emphasized = isRowEmphasized?.(row) ?? false
              const selected = selectedIds.includes(row.id)
              return (
                <tr
                  key={row.id}
                  className={cn(
                    'group transition-colors hover:bg-ground-dim',
                    emphasized && 'bg-accent-tint/40 hover:bg-accent-tint/60',
                    selected && 'bg-plate',
                    '[&>td:first-child]:shadow-none',
                    emphasized && '[&>td:first-child]:shadow-[inset_2px_0_0_#003459]',
                    rowClassName?.(row),
                  )}
                >
                  {selectable ? (
                    <td className={cn('w-9 pr-0 pl-3', cellSpacing)}>
                      <Checkbox
                        checked={selected}
                        onChange={() => toggleRow(row.id)}
                        aria-label={`Select row ${row.id}`}
                      />
                    </td>
                  ) : null}
                  {columns.map((column) => (
                    <td
                      key={column.id}
                      className={cn(
                        cellSpacing,
                        'px-3 text-[13.5px] text-ink-soft',
                        column.align === 'right' && 'text-right',
                        column.cellClassName,
                      )}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}
