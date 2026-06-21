import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ResultsCard from '../components/ResultsCard'
import AddToReportButton from '../components/AddToReportButton'
import { solveIdealGas, calculateHeatTransfer } from '../api/thermodynamics'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

const GAS_FIELDS = [
  { key: 'pressure', label: 'Pressure', unit: 'Pa' },
  { key: 'volume', label: 'Volume', unit: 'm³' },
  { key: 'moles', label: 'Moles', unit: 'mol' },
  { key: 'temperature', label: 'Temperature', unit: 'K' },
]

function IdealGasForm() {
  const [values, setValues] = useState({ pressure: '101325', volume: '1', moles: '', temperature: '300' })
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {}
      for (const { key } of GAS_FIELDS) {
        if (values[key] !== '') payload[key] = Number(values[key])
      }
      const data = await solveIdealGas(payload)
      setResult(data)
      addHistoryEntry({ module: 'Ideal Gas Law', inputs: payload, outputs: data })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 font-semibold">Ideal Gas Law (PV = nRT)</h2>
      <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">Leave exactly one field blank to solve for it.</p>
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        {GAS_FIELDS.map(({ key, label, unit }) => (
          <NumberField
            key={key}
            name={key}
            label={label}
            unit={unit}
            value={values[key]}
            onChange={(v) => setValues((s) => ({ ...s, [key]: v }))}
          />
        ))}
        <div className="col-span-2">
          <LoadingButton loading={loading}>Solve</LoadingButton>
        </div>
      </form>
      {result && (
        <div className="mt-4 space-y-3">
          <div className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {result.solved_for}: {formatNumber(result.value)}
          </div>
          <AddToReportButton moduleName="Ideal Gas Law" inputs={values} outputs={{ [result.solved_for]: result.value }} />
        </div>
      )}
    </div>
  )
}

function HeatTransferForm() {
  const [mass, setMass] = useState('1')
  const [specificHeat, setSpecificHeat] = useState('4186')
  const [deltaTemperature, setDeltaTemperature] = useState('10')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        mass: Number(mass),
        specific_heat: Number(specificHeat),
        delta_temperature: Number(deltaTemperature),
      }
      const data = await calculateHeatTransfer(payload)
      setResult(data)
      addHistoryEntry({ module: 'Heat Transfer', inputs: payload, outputs: data })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 font-semibold">Heat Transfer (Q = mcΔT)</h2>
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4">
        <NumberField name="mass" label="Mass" unit="kg" value={mass} onChange={setMass} />
        <NumberField name="specificHeat" label="Specific Heat" unit="J/(kg·K)" value={specificHeat} onChange={setSpecificHeat} />
        <NumberField name="deltaTemperature" label="ΔT" unit="K" value={deltaTemperature} onChange={setDeltaTemperature} />
        <div className="col-span-3">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>
      {result && (
        <div className="space-y-3">
          <ResultsCard
            title="Heat Energy"
            items={[{ label: 'Q', value: formatNumber(result.heat_energy), unit: 'J' }]}
          />
          <AddToReportButton
            moduleName="Heat Transfer"
            inputs={{ mass, specific_heat: specificHeat, delta_temperature: deltaTemperature }}
            outputs={result}
          />
        </div>
      )}
    </div>
  )
}

export default function Thermodynamics() {
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Thermodynamics Calculator" description="Ideal gas law and heat transfer." />
      <IdealGasForm />
      <HeatTransferForm />
    </div>
  )
}
