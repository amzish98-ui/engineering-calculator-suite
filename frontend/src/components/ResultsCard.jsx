export default function ResultsCard({ title = 'Results', items }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 text-sm font-semibold text-gray-500 dark:text-gray-400">{title}</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {items.map(({ label, value, unit }) => (
          <div key={label}>
            <div className="text-xs text-gray-500 dark:text-gray-400">{label}</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {value}
              {unit && <span className="ml-1 text-xs font-normal text-gray-500 dark:text-gray-400">{unit}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
