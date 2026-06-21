import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ChartPanel from '../components/ChartPanel'
import AddToReportButton from '../components/AddToReportButton'
import { evaluateExpression } from '../api/graphPlotter'
import { useHistory } from '../context/HistoryContext'

export default function GraphPlotter() {
  const [expression, setExpression] = useState('sin(x)')
  const [xMin, setXMin] = useState('-10')
  const [xMax, setXMax] = useState('10')
  const [points, setPoints] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const data = await evaluateExpression({ expression, x_min: Number(xMin), x_max: Number(xMax) })
      setPoints(data.points)
      addHistoryEntry({ module: 'Graph Plotter', inputs: { expression, x_min: xMin, x_max: xMax }, outputs: {} })
    } catch (err) {
      setError(err.message)
      setPoints(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader title="Graph Plotter" description="Plot a math expression in x, e.g. sin(x), x**2, x**3 - 4*x + 2." />
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-3 dark:border-gray-800 dark:bg-gray-900">
        <div className="sm:col-span-3">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-gray-700 dark:text-gray-300">Expression (in terms of x)</span>
            <input
              name="expression"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono focus:border-emerald-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900"
              placeholder="sin(x)"
            />
          </label>
        </div>
        <NumberField name="xMin" label="x min" value={xMin} onChange={setXMin} />
        <NumberField name="xMax" label="x max" value={xMax} onChange={setXMax} />
        <div className="flex items-end">
          <LoadingButton loading={loading}>Plot</LoadingButton>
        </div>
      </form>

      {points && (
        <div className="space-y-4">
          <ChartPanel title={expression} data={points} xLabel="x" yLabel="y" color="#3b82f6" />
          <AddToReportButton
            moduleName="Graph Plotter"
            inputs={{ expression, x_min: xMin, x_max: xMax }}
            outputs={{}}
            chartData={points}
            chartTitle={expression}
          />
        </div>
      )}
    </div>
  )
}
