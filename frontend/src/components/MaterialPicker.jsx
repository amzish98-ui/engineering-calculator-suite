import { useEffect, useState } from 'react'
import { listMaterials } from '../api/materials'

export default function MaterialPicker({ value, onSelect }) {
  const [materials, setMaterials] = useState([])

  useEffect(() => {
    listMaterials().then(setMaterials).catch(() => setMaterials([]))
  }, [])

  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-gray-700 dark:text-gray-300">Material (optional)</span>
      <select
        value={value ?? ''}
        onChange={(e) => {
          const name = e.target.value
          if (!name) {
            onSelect(null)
            return
          }
          const material = materials.find((m) => m.name === name)
          onSelect(material ?? null)
        }}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 focus:border-emerald-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900"
      >
        <option value="">Custom values</option>
        {materials.map((m) => (
          <option key={m.name} value={m.name}>
            {m.name}
          </option>
        ))}
      </select>
    </label>
  )
}
