import { useCallback, useMemo, useState } from 'react'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import {
  DEFAULT_PAGE_SIZE,
  HEALTH_META,
  HEALTH_OPTIONS,
  STAGE_META,
  STAGE_OPTIONS,
} from '@/lib/constants'
import type { Health, Project, ProjectQuery, Stage } from '@/types/project'
import type { SortDirection, SortState } from '@/components/data/DataTable'

export interface ProjectFilterInit {
  health?: string | null
  stage?: string | null
  owner?: string | null
  search?: string | null
}

const HEALTH_VALUES = HEALTH_OPTIONS.map((option) => option.value)
const STAGE_VALUES = STAGE_OPTIONS.map((option) => option.value)

function toHealth(value: string | null | undefined): Health | 'all' {
  return HEALTH_VALUES.includes(value as Health) ? (value as Health) : 'all'
}

function toStage(value: string | null | undefined): Stage | 'all' {
  return STAGE_VALUES.includes(value as Stage) ? (value as Stage) : 'all'
}

/**
 * Search, filter, sort and paginate a project list.
 * Filter changes always reset pagination to the first page.
 */
export function useProjectFilters(projects: Project[], init: ProjectFilterInit = {}) {
  const [query, setQuery] = useState<ProjectQuery>({
    search: init.search ?? '',
    health: toHealth(init.health),
    stage: toStage(init.stage),
    owner: init.owner ?? 'all',
  })
  const [sort, setSort] = useState<SortState>({ key: 'health', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE)

  const debouncedSearch = useDebouncedValue(query.search, 200)

  const updateQuery = useCallback((patch: Partial<ProjectQuery>) => {
    setQuery((current) => ({ ...current, ...patch }))
    setPage(1)
  }, [])

  const clearFilters = useCallback(() => {
    setQuery({ search: '', health: 'all', stage: 'all', owner: 'all' })
    setPage(1)
  }, [])

  const toggleSort = useCallback((key: string) => {
    setSort((current) =>
      current.key === key
        ? { key, direction: (current.direction === 'asc' ? 'desc' : 'asc') as SortDirection }
        : { key, direction: 'asc' },
    )
    setPage(1)
  }, [])

  const filtered = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase()

    return projects.filter((project) => {
      if (query.health !== 'all' && project.health !== query.health) return false
      if (query.stage !== 'all' && project.stage !== query.stage) return false
      if (query.owner !== 'all' && project.owner !== query.owner) return false
      if (!term) return true

      return [project.name, project.client, project.code, project.owner].some((value) =>
        value.toLowerCase().includes(term),
      )
    })
  }, [projects, query.health, query.stage, query.owner, debouncedSearch])

  const sorted = useMemo(() => {
    const list = [...filtered]
    const direction = sort.direction === 'asc' ? 1 : -1

    list.sort((a, b) => {
      switch (sort.key) {
        case 'health':
          return (HEALTH_META[a.health].weight - HEALTH_META[b.health].weight) * direction
        case 'stage':
          return (STAGE_META[a.stage].weight - STAGE_META[b.stage].weight) * direction
        case 'targetDate':
          return a.targetDate.localeCompare(b.targetDate) * direction
        case 'updatedAt':
          return a.updatedAt.localeCompare(b.updatedAt) * direction
        default:
          return a.name.localeCompare(b.name) * direction
      }
    })

    return list
  }, [filtered, sort])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const rows = useMemo(
    () => sorted.slice((safePage - 1) * pageSize, safePage * pageSize),
    [sorted, safePage, pageSize],
  )

  const activeFilterCount = useMemo(() => {
    let count = 0
    if (query.health !== 'all') count += 1
    if (query.stage !== 'all') count += 1
    if (query.owner !== 'all') count += 1
    if (query.search.trim()) count += 1
    return count
  }, [query])

  const pageSizeChange = useCallback((size: number) => {
    setPageSize(size)
    setPage(1)
  }, [])

  return {
    query,
    updateQuery,
    clearFilters,
    activeFilterCount,
    sort,
    toggleSort,
    page: safePage,
    setPage,
    pageSize,
    setPageSize: pageSizeChange,
    pageCount,
    rows,
    total: sorted.length,
  }
}
