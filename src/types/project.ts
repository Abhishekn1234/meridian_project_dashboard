export type Health = 'on-track' | 'at-risk' | 'blocked' | 'complete'

export type Stage = 'discovery' | 'delivery' | 'review' | 'complete'

export interface Milestone {
  id: string
  title: string
  dueDate: string
  completed: boolean
}

export interface Project {
  id: string
  /** Stored reference shown in the detail header, e.g. `PRJ-1042`. */
  code: string
  name: string
  client: string
  stage: Stage
  health: Health
  owner: string
  startDate: string
  targetDate: string
  description: string
  milestones: Milestone[]
  updatedAt: string
}

export type ActivityKind =
  | 'health'
  | 'stage'
  | 'milestone'
  | 'date'
  | 'owner'
  | 'created'
  | 'archived'

export interface ActivityEvent {
  id: string
  projectId: string
  projectName: string
  actor: string
  kind: ActivityKind
  /** Stored field that changed, e.g. `Health`. */
  field: string
  previousValue: string
  nextValue: string
  at: string
}

/** Fields accepted by the create/edit project form. */
export type ProjectDraft = Pick<
  Project,
  'name' | 'client' | 'owner' | 'stage' | 'health' | 'targetDate' | 'description'
>

export type ProjectSortKey = 'name' | 'targetDate' | 'stage' | 'health' | 'updatedAt'

export interface ProjectQuery {
  search: string
  health: Health | 'all'
  stage: Stage | 'all'
  owner: string | 'all'
}
