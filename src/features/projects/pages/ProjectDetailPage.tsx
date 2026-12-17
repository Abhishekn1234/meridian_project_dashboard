import { ArrowLeft, Ellipsis, Pencil } from 'lucide-react'
import { useMemo } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ActivityList } from '@/components/data/ActivityList'
import { MetaList } from '@/components/data/MetaList'
import { SectionHeader } from '@/components/layout/SectionHeader'
import {
  Button,
  DropdownMenu,
  EmptyState,
  Skeleton,
  StageTag,
  StatusChip,
  Tabs,
} from '@/components/ui'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { daysFromToday, formatDate, formatDueLabel, pluralize } from '@/lib/format'
import { MilestoneList, MilestoneProgress } from '../components/MilestoneList'
import { useProjectActions } from '../hooks/useProjectActions'
import { useProjects } from '../hooks/useProjects'

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { getProject, loading, toggleMilestone, events } = useProjects()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const actions = useProjectActions(() => navigate('/projects'))

  const project = projectId ? getProject(projectId) : undefined
  useDocumentTitle(project?.name ?? 'Project detail')

  const projectEvents = useMemo(
    () => events.filter((event) => event.projectId === projectId),
    [events, projectId],
  )

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-7 w-80" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!project) {
    return (
      <div className="rounded-xs border border-hairline bg-white py-6">
        <EmptyState
          title="Project not found"
          description="This record may have been archived. Open the portfolio to see active projects."
          action={
            <Button variant="secondary" size="sm" onClick={() => navigate('/projects')}>
              Open projects
            </Button>
          }
        />
      </div>
    )
  }

  const completedMilestones = project.milestones.filter(
    (milestone) => milestone.completed,
  ).length
  const totalMilestones = project.milestones.length
  const daysToTarget = daysFromToday(project.targetDate)

  const tab = searchParams.get('tab') ?? 'overview'
  const setTab = (nextTab: string) => {
    setSearchParams({ tab: nextTab }, { replace: true })
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'milestones', label: 'Milestones', count: totalMilestones },
    { id: 'activity', label: 'Activity', count: projectEvents.length },
  ]

  return (
    <div className="flex flex-col gap-4">
      <Link
        to="/projects"
        className="inline-flex w-fit items-center gap-1.5 text-[12.5px] text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        Projects
      </Link>

      <div className="flex flex-col gap-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-[23px] uppercase leading-tight tracking-[0.02em] text-ink">
                {project.name}
              </h1>
              <StatusChip health={project.health} />
            </div>
            <p className="numerals flex flex-wrap items-center gap-2 text-[12.5px] text-ink-muted">
              <span>{project.code}</span>
              <span aria-hidden="true" className="text-hairline-strong">
                /
              </span>
              <span>{project.client}</span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              leadingIcon={<Pencil size={13} />}
              onClick={() => actions.openEdit(project)}
            >
              Edit project
            </Button>
            <DropdownMenu
              triggerLabel="Project actions"
              trigger={<Ellipsis size={16} />}
              triggerClassName="size-8 justify-center border border-plate-edge bg-white text-ink-soft hover:bg-ground-dim"
              items={[
                {
                  id: 'archive',
                  label: 'Archive project',
                  tone: 'danger',
                  onSelect: () => actions.requestArchive(project),
                },
              ]}
            />
          </div>
        </div>

        <MetaList
          items={[
            { label: 'Stage', value: <StageTag stage={project.stage} /> },
            { label: 'Owner', value: project.owner },
            {
              label: 'Target date',
              value: (
                <span className="flex items-baseline gap-2">
                  {formatDate(project.targetDate)}
                  <span
                    className={
                      daysToTarget < 0
                        ? 'text-[12px] font-semibold text-blocked'
                        : 'text-[12px] text-ink-muted'
                    }
                  >
                    {formatDueLabel(project.targetDate)}
                  </span>
                </span>
              ),
            },
            { label: 'Last updated', value: formatDate(project.updatedAt) },
          ]}
        />
      </div>

      <Tabs items={tabs} value={tab} onChange={setTab} label="Project sections" />

      <div
        role="tabpanel"
        id={`panel-${tab}`}
        aria-labelledby={`tab-${tab}`}
        className="flex flex-col gap-4"
      >
        {tab === 'overview' ? (
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
            <div className="rounded-xs border border-hairline bg-white">
              <SectionHeader title="Scope" />
              <p className="px-3 py-3 text-[13.5px] leading-6 text-ink-soft">
                {project.description || 'No description stored on this record.'}
              </p>

              <SectionHeader
                title="Milestones"
                meta={`${completedMilestones}/${totalMilestones} complete`}
                action={<MilestoneProgress project={project} className="w-32" />}
              />
              <MilestoneList project={project} limit={5} />
            </div>

            <aside className="rounded-xs border border-hairline bg-white">
              <SectionHeader title="Record" />
              <dl className="divide-y divide-hairline">
                <RecordRow label="Client" value={project.client} />
                <RecordRow label="Start date" value={formatDate(project.startDate)} />
                <RecordRow
                  label="Target date"
                  value={formatDate(project.targetDate)}
                />
                <RecordRow
                  label="Milestones complete"
                  value={`${completedMilestones} of ${totalMilestones}`}
                />
                <RecordRow
                  label="Days to target"
                  value={daysToTarget >= 0 ? `${daysToTarget}` : `${Math.abs(daysToTarget)} late`}
                />
              </dl>
            </aside>
          </div>
        ) : null}

        {tab === 'milestones' ? (
          <div className="rounded-xs border border-hairline bg-white">
            <SectionHeader
              title="Milestones"
              meta={`${completedMilestones}/${totalMilestones} complete`}
              action={<MilestoneProgress project={project} className="w-32" />}
            />
            <MilestoneList
              project={project}
              onToggle={(milestoneId) =>
                toggleMilestone(project.id, milestoneId, user?.name ?? 'You')
              }
            />
          </div>
        ) : null}

        {tab === 'activity' ? (
          <div className="rounded-xs border border-hairline bg-white">
            <SectionHeader
              title="Activity"
              meta={pluralize(projectEvents.length, 'event')}
            />
            <ActivityList
              events={projectEvents}
              emptyState={
                <EmptyState
                  title="No activity"
                  description="Field changes to this record appear here."
                />
              }
            />
          </div>
        ) : null}
      </div>

      {actions.dialogs}
    </div>
  )
}

function RecordRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 px-3 py-2">
      <dt className="text-[12.5px] text-ink-muted">{label}</dt>
      <dd className="numerals text-[13px] font-medium text-ink">{value}</dd>
    </div>
  )
}
