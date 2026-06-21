import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import ErrorBanner from '../components/ErrorBanner'
import { listMaterials } from '../api/materials'
import { formatNumber } from '../utils/format'

const COLUMNS = [
  { key: 'density', label: 'Density', unit: 'kg/m³' },
  { key: 'youngs_modulus', label: "Young's Modulus", unit: 'Pa' },
  { key: 'yield_strength', label: 'Yield Strength', unit: 'Pa' },
  { key: 'ultimate_strength', label: 'Ultimate Strength', unit: 'Pa' },
  { key: 'shear_modulus', label: 'Shear Modulus', unit: 'Pa' },
]

export default function Materials() {
  const [materials, setMaterials] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    listMaterials().then(setMaterials).catch((e) => setError(e.message))
  }, [])

  return (
    <div>
      <PageHeader title="Material Database" description="Reference properties used across the other modules." />
      <ErrorBanner message={error} />
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800">
              <th className="px-4 py-3 font-semibold">Material</th>
              {COLUMNS.map((c) => (
                <th key={c.key} className="px-4 py-3 font-semibold">
                  {c.label} <span className="text-xs text-gray-400">({c.unit})</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => (
              <tr key={m.name} className="border-b border-gray-100 last:border-0 dark:border-gray-800">
                <td className="px-4 py-3 font-medium">{m.name}</td>
                {COLUMNS.map((c) => (
                  <td key={c.key} className="px-4 py-3">
                    {formatNumber(m[c.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
