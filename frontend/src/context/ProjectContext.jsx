import { createContext, useContext, useState, useCallback } from 'react'
import { loadJSON, saveJSON } from '../utils/storage'

const SAVED_PROJECTS_KEY = 'ecs_saved_projects'

const ProjectContext = createContext(null)

export function ProjectProvider({ children }) {
  const [projectName, setProjectName] = useState('My Engineering Project')
  const [sections, setSections] = useState([])
  const [savedProjects, setSavedProjects] = useState(() => loadJSON(SAVED_PROJECTS_KEY, []))

  const addSection = useCallback((section) => {
    setSections((s) => [...s, { id: crypto.randomUUID(), ...section }])
  }, [])

  const removeSection = useCallback((id) => {
    setSections((s) => s.filter((sec) => sec.id !== id))
  }, [])

  const clearProject = useCallback(() => setSections([]), [])

  const saveCurrentProject = useCallback(() => {
    setSavedProjects((prev) => {
      const next = [...prev.filter((p) => p.name !== projectName), { name: projectName, sections, savedAt: new Date().toISOString() }]
      saveJSON(SAVED_PROJECTS_KEY, next)
      return next
    })
  }, [projectName, sections])

  const loadSavedProject = useCallback((name) => {
    setSavedProjects((prev) => {
      const found = prev.find((p) => p.name === name)
      if (found) {
        setProjectName(found.name)
        setSections(found.sections)
      }
      return prev
    })
  }, [])

  const deleteSavedProject = useCallback((name) => {
    setSavedProjects((prev) => {
      const next = prev.filter((p) => p.name !== name)
      saveJSON(SAVED_PROJECTS_KEY, next)
      return next
    })
  }, [])

  return (
    <ProjectContext.Provider
      value={{
        projectName,
        setProjectName,
        sections,
        addSection,
        removeSection,
        clearProject,
        savedProjects,
        saveCurrentProject,
        loadSavedProject,
        deleteSavedProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  )
}

export function useProject() {
  const ctx = useContext(ProjectContext)
  if (!ctx) throw new Error('useProject must be used within ProjectProvider')
  return ctx
}
