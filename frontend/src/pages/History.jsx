import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { useHistory } from '../context/HistoryContext'
import { listConstants } from '../api/constants'
import { formatNumber } from '../utils/format'

function ConstantsTable() {
  const [constants, setConstants] = useState(null)

  useEffect(() => {
    listConstants().then(setConstants).catch(() => setConstants(null))
  }, [])

  if (!constants) return null

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 font-semibold">Engineering Constants</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Object.entries(constants).map(([key, c]) => (
          <div key={key}>
            <div className="text-xs text-gray-500 dark:text-gray-400">{c.symbol}</div>
            <div className="font-semibold">{formatNumber(c.value)}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{c.unit}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function History() {
  const { entries, clearHistory } = useHistory()

  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="History & Constants" description="Recent calculations and reference constants." />

      <ConstantsTable />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Calculation History</h2>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="rounded-md px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
            >
              Clear History
            </button>
          )}
        </div>
        {entries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-400 dark:border-gray-700">
            No calculations yet. Results from most modules are logged here automatically.
          </div>
        ) : (
          <div className="space-y-2">
            {entries.map((entry) => (
              <div key={entry.id} className="rounded-xl border border-gray-200 bg-white p-3 text-sm dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{entry.module}</span>
                  <span className="text-xs text-gray-400">{new Date(entry.timestamp).toLocaleString()}</span>
                </div>
                <div className="mt-1 text-gray-500 dark:text-gray-400">
                  {Object.entries(entry.outputs ?? {})
                    .map(([k, v]) => `${k}: ${typeof v === 'number' ? formatNumber(v) : v}`)
                    .join(', ')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
