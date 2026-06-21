import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import SelectField from '../components/SelectField'
import NumberField from '../components/NumberField'
import ErrorBanner from '../components/ErrorBanner'
import { getUnits, convertUnits } from '../api/unitConverter'
import { formatNumber } from '../utils/format'

const CATEGORIES = ['length', 'force', 'pressure', 'temperature', 'energy']

export default function UnitConverter() {
  const [unitsByCategory, setUnitsByCategory] = useState({})
  const [category, setCategory] = useState('length')
  const [fromUnit, setFromUnit] = useState('')
  const [toUnit, setToUnit] = useState('')
  const [value, setValue] = useState('1')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getUnits()
      .then((data) => {
        setUnitsByCategory(data)
        const initial = data['length']
        setFromUnit(initial?.[0] ?? '')
        setToUnit(initial?.[1] ?? initial?.[0] ?? '')
      })
      .catch((e) => setError(e.message))
  }, [])

  useEffect(() => {
    if (!fromUnit || !toUnit || value === '') return
    convertUnits({ category, value: Number(value), from_unit: fromUnit, to_unit: toUnit })
      .then((data) => {
        setResult(data.result)
        setError(null)
      })
      .catch((e) => {
        setError(e.message)
        setResult(null)
      })
  }, [category, fromUnit, toUnit, value])

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory)
    const units = unitsByCategory[newCategory]
    if (units?.length) {
      setFromUnit(units[0])
      setToUnit(units[1] ?? units[0])
    }
  }

  const units = unitsByCategory[category] ?? []

  return (
    <div className="max-w-xl">
      <PageHeader title="Unit Converter" description="Convert between common engineering units." />
      <ErrorBanner message={error} />
      <div className="mt-4 space-y-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <SelectField name="category" label="Category" value={category} onChange={handleCategoryChange} options={CATEGORIES} />
        <NumberField name="value" label="Value" value={value} onChange={setValue} />
        <div className="grid grid-cols-2 gap-4">
          <SelectField name="fromUnit" label="From" value={fromUnit} onChange={setFromUnit} options={units} />
          <SelectField name="toUnit" label="To" value={toUnit} onChange={setToUnit} options={units} />
        </div>
        {result !== null && (
          <div className="rounded-lg bg-emerald-50 px-4 py-3 text-lg font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {value} {fromUnit} = {formatNumber(result)} {toUnit}
          </div>
        )}
      </div>
    </div>
  )
}
