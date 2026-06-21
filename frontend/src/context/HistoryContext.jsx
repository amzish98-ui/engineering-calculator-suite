import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { loadJSON, saveJSON } from '../utils/storage'

const HISTORY_KEY = 'ecs_history'
const MAX_ENTRIES = 100

const HistoryContext = createContext(null)

export function HistoryProvider({ children }) {
  const [entries, setEntries] = useState(() => loadJSON(HISTORY_KEY, []))

  useEffect(() => {
    saveJSON(HISTORY_KEY, entries)
  }, [entries])

  const addHistoryEntry = useCallback((entry) => {
    setEntries((prev) => [
      { id: crypto.randomUUID(), timestamp: new Date().toISOString(), ...entry },
      ...prev,
    ].slice(0, MAX_ENTRIES))
  }, [])

  const clearHistory = useCallback(() => setEntries([]), [])

  return (
    <HistoryContext.Provider value={{ entries, addHistoryEntry, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  )
}

export function useHistory() {
  const ctx = useContext(HistoryContext)
  if (!ctx) throw new Error('useHistory must be used within HistoryProvider')
  return ctx
}
