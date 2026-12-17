import { Ellipsis, FolderKanban, Plus, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { DataTable, type DataColumn } from '@/components/data/DataTable'
import { PageHeader } from '@/components/layout/PageHeader'
import {
  Button,
  DropdownMenu,
  EmptyState,
  Pagination,
  SearchInput,
  Select,
  StageTag,
  StatusChip,
} from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { HEALTH_OPTIONS, STAGE_OPTIONS } from '@/lib/constants'
import { formatDate } from '@/lib/format'
import type { Health, Project, Stage } from '@/types/project'
import { MilestoneProgress } from '../components/MilestoneList'
import { useProjectActions } from '../hooks/useProjectActions'
import { useProjectFilters } from '../hooks/useProjectFilters'
import { useProjects } from '../hooks/useProjects'

export function ProjectsPage() {
  const { projects, loading } = useProjects()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const actions = useProjectActions()
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  useDocumentTitle('Projects')

  const filters = useProjectFilters(projects, {
    health: searchParams.get('health'),
    stage: searchParams.get('stage'),
    owner: searchParams.get('owner'),
    search: searchParams.get('q'),
  })

  // Drop selections that no longer point at an existing record.
  useEffect(() => {
    setSelectedIds((current) =>
      current.filter((id) => projects.some((project) => project.id === id)),
    )
  }, [projects])

  const owners = useMemo(
    () => Array.from(new Set(projects.map((project) => project.owner))).sort(),
    [projects],
  )

  const selectedProjects = useMemo(
    () => projects.filter((project) => selectedIds.includes(project.id)),
    [projects, selectedIds],
  )

  const columns = useMemo<DataColumn<Project>[]>(
    () => [
      {
        id: 'name',
        header: 'Project',
        sortable: true,
        cell: (row) => (
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="numerals shrink-0 text-[11.5px] text-ink-muted">
              {row.code}
            </span>
            <Link
              to={`/projects/${row.id}`}
              className="truncate font-medium text-accent underline-offset-2 hover:underline"
            >
              {row.name}
            </Link>
          </div>
        ),
      },
      {
        id: 'stage',
        header: 'Stage',
        sortable: true,
        cell: (row) => <StageTag stage={row.stage} />,
      },
      {
        id: 'health',
        header: 'Health',
        sortable: true,
        cell: (row) => <StatusChip health={row.health} />,
      },
      {
        id: 'owner',
        header: 'Owner',
        cell: (row) => <span className="whitespace-nowrap">{row.owner}</span>,
      },
      {
        id: 'targetDate',
        header: 'Target date',
        sortable: true,
        cell: (row) => (
          <span className="numerals whitespace-nowrap">{formatDate(row.targetDate)}</span>
        ),
      },
      {
        id: 'milestones',
        header: 'Milestones',
        width: '150px',
        cell: (row) =>
          row.milestones.length === 0 ? (
            <span className="text-[12.5px] text-ink-muted">None</span>
          ) : (
            <MilestoneProgress project={row} />
          ),
      },
      {
        id: 'actions',
        header: '',
        align: 'right',
        width: '52px',
        cell: (row) => (
          <div className="flex justify-end">
            <DropdownMenu
              triggerLabel={`Actions for ${row.name}`}
              trigger={<Ellipsis size={16} />}
              triggerClassName="size-7 justify-center text-ink-muted hover:bg-plate hover:text-ink"
              items={[
                {
                  id: 'open',
                  label: 'Open project',
                  onSelect: () => navigate(`/projects/${row.id}`),
                },
                { id: 'edit', label: 'Edit project', onSelect: () => actions.openEdit(row) },
                {
                  id: 'archive',
                  label: 'Archive project',
                  tone: 'danger',
                  onSelect: () => actions.requestArchive(row),
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [actions, navigate],
  )

  const emptyState =
    projects.length === 0 ? (
      <EmptyState
        icon={<FolderKanban size={16} />}
        title="No projects"
        description="Create the first project record for this workspace."
        action={
          <Button size="sm" onClick={actions.openCreate} leadingIcon={<Plus size={13} />}>
            Create project
          </Button>
        }
      />
    ) : (
      <EmptyState
        title="No matching projects"
        description="No record matches the current search and filters."
        action={
          <Button variant="secondary" size="sm" onClick={filters.clearFilters}>
            Clear filters
          </Button>
        }
      />
    )

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      <PageHeader
        title="Projects"
        actions={
          <Button
            size="sm"
            onClick={actions.openCreate}
            leadingIcon={<Plus size={14} />}
          >
            New project
          </Button>
        }
      />

      <div className="rounded-xs border border-hairline bg-white">
        <div className="flex flex-wrap items-center gap-2 border-b border-hairline px-3 py-2.5">
          <SearchInput
            className="mr-auto"
            label="Search projects"
            placeholder="Search name, client or code"
            value={filters.query.search}
            onChange={(value) => filters.updateQuery({ search: value })}
          />

          <Select
            aria-label="Filter by health"
            className="w-36"
            value={filters.query.health}
            onChange={(event) =>
              filters.updateQuery({ health: event.target.value as Health | 'all' })
            }
          >
            <option value="all">All health</option>
            {HEALTH_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filter by stage"
            className="w-36"
            value={filters.query.stage}
            onChange={(event) =>
              filters.updateQuery({ stage: event.target.value as Stage | 'all' })
            }
          >
            <option value="all">All stages</option>
            {STAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Filter by owner"
            className="w-40"
            value={filters.query.owner}
            onChange={(event) => filters.updateQuery({ owner: event.target.value })}
          >
            <option value="all">All owners</option>
            {owners.map((owner) => (
              <option key={owner} value={owner}>
                {owner}
              </option>
            ))}
          </Select>

          {filters.activeFilterCount > 0 ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={filters.clearFilters}
              leadingIcon={<X size={13} />}
            >
              Clear filters
            </Button>
          ) : null}
        </div>

        {selectedIds.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-accent-tint/60 px-3 py-2">
            <p className="text-[12.5px] font-semibold text-accent">
              {selectedIds.length} selected
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedIds([])}
              >
                Clear selection
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => actions.requestBulkArchive(selectedProjects)}
              >
                Archive selected
              </Button>
            </div>
          </div>
        ) : null}

        <DataTable
          label="Project portfolio"
          columns={columns}
          rows={filters.rows}
          loading={loading}
          sort={filters.sort}
          onSortChange={filters.toggleSort}
          selectable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          emptyState={emptyState}
        />

        <Pagination
          page={filters.page}
          pageCount={filters.pageCount}
          onPageChange={filters.setPage}
          total={filters.total}
          pageSize={filters.pageSize}
          onPageSizeChange={filters.setPageSize}
          itemLabel="projects"
        />
      </div>

      {actions.dialogs}
    </div>
  )
}
