import { useContext } from 'react'
import { ProjectsContext, type ProjectsContextValue } from '../context/projects-context'

export function useProjects(): ProjectsContextValue {
  const context = useContext(ProjectsContext)
  if (!context) {
    throw new Error('useProjects must be used inside a ProjectsProvider')
  }
  return context
}
