import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import ErrorBanner from '../components/ErrorBanner'
import { useProject } from '../context/ProjectContext'
import { generateReport } from '../api/reports'

export default function Reports() {
  const {
    projectName,
    setProjectName,
    sections,
    removeSection,
    clearProject,
    savedProjects,
    saveCurrentProject,
    loadSavedProject,
    deleteSavedProject,
  } = useProject()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    try {
      const blob = await generateReport({
        project_name: projectName,
        sections: sections.map(({ module_name, inputs, outputs, chart_data, chart_title }) => ({
          module_name,
          inputs,
          outputs,
          chart_data: chart_data ?? null,
          chart_title: chart_title ?? null,
        })),
      })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${projectName || 'report'}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <PageHeader title="Report Generator" description="Collect results from any module and export them as a PDF." />
      <ErrorBanner message={error} />

      <div className="mb-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-gray-700 dark:text-gray-300">Project Name</span>
          <input
            name="projectName"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:border-emerald-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900"
          />
        </label>
      </div>

      <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">Saved Projects</h2>
          <button
            type="button"
            onClick={saveCurrentProject}
            disabled={sections.length === 0}
            className="rounded-md border border-emerald-600 px-2 py-1 text-sm text-emerald-600 hover:bg-emerald-50 disabled:opacity-50 dark:hover:bg-emerald-950"
          >
            Save Current As "{projectName}"
          </button>
        </div>
        {savedProjects.length === 0 ? (
          <p className="text-sm text-gray-400">No saved projects yet.</p>
        ) : (
          <div className="space-y-2">
            {savedProjects.map((p) => (
              <div key={p.name} className="flex items-center justify-between rounded-md border border-gray-100 px-3 py-2 text-sm dark:border-gray-800">
                <span>
                  {p.name} <span className="text-xs text-gray-400">({p.sections.length} section(s))</span>
                </span>
                <div className="flex gap-2">
                  <button type="button" onClick={() => loadSavedProject(p.name)} className="text-emerald-600 hover:underline">
                    Load
                  </button>
                  <button type="button" onClick={() => deleteSavedProject(p.name)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {sections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-400 dark:border-gray-700">
          No sections yet. Go to any calculator module and click "Add to Report" after calculating a result.
        </div>
      ) : (
        <div className="space-y-3">
          {sections.map((section) => (
            <div
              key={section.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
            >
              <div>
                <div className="font-semibold">{section.module_name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {Object.keys(section.outputs ?? {}).length} result field(s)
                  {section.chart_data ? ', 1 chart' : ''}
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeSection(section.id)}
                className="rounded-md px-2 py-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading || sections.length === 0}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {loading ? 'Generating…' : 'Generate PDF'}
        </button>
        {sections.length > 0 && (
          <button
            type="button"
            onClick={clearProject}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium dark:border-gray-700"
          >
            Clear All
          </button>
        )}
      </div>
    </div>
  )
}
