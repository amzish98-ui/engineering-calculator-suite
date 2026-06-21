import { useState } from 'react'
import { useProject } from '../context/ProjectContext'

export default function AddToReportButton({ moduleName, inputs, outputs, chartData, chartTitle }) {
  const { addSection } = useProject()
  const [added, setAdded] = useState(false)

  const handleClick = () => {
    addSection({ module_name: moduleName, inputs, outputs, chart_data: chartData, chart_title: chartTitle })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="rounded-lg border border-emerald-600 px-3 py-1.5 text-sm font-medium text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950"
    >
      {added ? 'Added ✓' : '+ Add to Report'}
    </button>
  )
}
