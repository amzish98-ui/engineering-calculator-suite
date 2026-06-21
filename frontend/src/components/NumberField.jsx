export default function NumberField({ label, value, onChange, unit, step = 'any', min, ...rest }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-gray-700 dark:text-gray-300">{label}</span>
      <div className="flex items-stretch">
        <input
          type="number"
          step={step}
          min={min}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-l-lg border border-gray-300 bg-white px-3 py-2 focus:border-emerald-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900"
          {...rest}
        />
        {unit && (
          <span className="flex items-center rounded-r-lg border border-l-0 border-gray-300 bg-gray-100 px-3 text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
            {unit}
          </span>
        )}
      </div>
    </label>
  )
}
