import { Ellipsis, Plus } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ActivityList } from '@/components/data/ActivityList'
import { DataTable, type DataColumn } from '@/components/data/DataTable'
import { SectionHeader } from '@/components/layout/SectionHeader'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button, DropdownMenu, EmptyState, StatusChip } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { HEALTH_META } from '@/lib/constants'
import { formatDate } from '@/lib/format'
import type { Project } from '@/types/project'
import { MilestoneProgress } from '@/features/projects/components/MilestoneList'
import { useProjectActions } from '@/features/projects/hooks/useProjectActions'
import { useProjects } from '@/features/projects/hooks/useProjects'
import { AttentionStrip } from '../components/AttentionStrip'
import { MetricStrip, type MetricCell } from '../components/MetricStrip'
import { useOverviewMetrics } from '../hooks/useOverviewMetrics'

const QUEUE_LIMIT = 8
const ACTIVITY_LIMIT = 8

export function OverviewPage() {
  const { projects, events, loading } = useProjects()
  const metrics = useOverviewMetrics(projects)
  const actions = useProjectActions()
  const navigate = useNavigate()
  useDocumentTitle('Overview')

  const queue = useMemo(
    () =>
      [...projects]
        .sort(
          (a, b) =>
            HEALTH_META[a.health].weight - HEALTH_META[b.health].weight ||
            a.targetDate.localeCompare(b.targetDate),
        )
        .slice(0, QUEUE_LIMIT),
    [projects],
  )

  const cells: MetricCell[] = [
    {
      id: 'active',
      label: 'Active',
      value: metrics.activeProjects,
      window: 'Open records',
      to: '/projects',
    },
    {
      id: 'blocked',
      label: 'Blocked',
      value: metrics.blockedProjects,
      window: 'Needs a decision',
      to: '/projects?health=blocked',
      tone: 'blocked',
    },
    {
      id: 'due',
      label: 'Due in 7 days',
      value: metrics.dueWithinSevenDays,
      window: 'Target dates',
    },
    {
      id: 'completed',
      label: 'Completed',
      value: metrics.completedRecently,
      window: 'Last 30 days',
      to: '/projects?health=complete',
    },
  ]

  const columns = useMemo<DataColumn<Project>[]>(
    () => [
      {
        id: 'name',
        header: 'Project',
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
        id: 'health',
        header: 'Health',
        width: '112px',
        cell: (row) => <StatusChip health={row.health} />,
      },
      {
        id: 'owner',
        header: 'Owner',
        width: '130px',
        cell: (row) => <span className="whitespace-nowrap">{row.owner}</span>,
      },
      {
        id: 'target',
        header: 'Target',
        align: 'right',
        width: '112px',
        cell: (row) => (
          <span className="numerals whitespace-nowrap">{formatDate(row.targetDate)}</span>
        ),
      },
      {
        id: 'milestones',
        header: 'Milestones',
        width: '140px',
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

  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      <PageHeader
        title="Overview"
        description={`${metrics.activeProjects} active of ${projects.length} records`}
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

      <MetricStrip cells={cells} />

      {metrics.attentionProject ? (
        <AttentionStrip project={metrics.attentionProject} />
      ) : null}

      <div className="grid items-start gap-5 2xl:grid-cols-[minmax(0,1fr)_400px]">
        <section className="rounded-xs border border-hairline bg-white">
          <SectionHeader
            title="Portfolio"
            meta={`${projects.length} records`}
            action={
              <Link
                to="/projects"
                className="text-[12.5px] font-semibold text-accent underline-offset-2 hover:underline"
              >
                All projects
              </Link>
            }
          />
          <DataTable
            label="Portfolio queue"
            columns={columns}
            rows={queue}
            loading={loading}
            density="compact"
            isRowEmphasized={(row) => row.id === metrics.attentionProject?.id}
            emptyState={
              <EmptyState
                title="No projects"
                description="Project records appear here once they are created."
                action={
                  <Button size="sm" onClick={actions.openCreate} leadingIcon={<Plus size={13} />}>
                    Create project
                  </Button>
                }
              />
            }
          />
        </section>

        <aside className="rounded-xs border border-hairline bg-white">
          <SectionHeader title="Activity" meta="Field changes" />
          <ActivityList
            events={events}
            limit={ACTIVITY_LIMIT}
            loading={loading}
            emptyState={
              <EmptyState
                title="No activity"
                description="Changes to project fields are recorded here."
              />
            }
          />
        </aside>
      </div>

      {actions.dialogs}
    </div>
  )
}
