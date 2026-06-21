import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import SelectField from '../components/SelectField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import AddToReportButton from '../components/AddToReportButton'
import { calculateReynolds, solveBernoulli } from '../api/fluidMechanics'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

const REGIME_COLOR = {
  laminar: 'text-emerald-600 dark:text-emerald-400',
  transitional: 'text-amber-600 dark:text-amber-400',
  turbulent: 'text-red-600 dark:text-red-400',
}

function ReynoldsForm() {
  const [density, setDensity] = useState('1000')
  const [velocity, setVelocity] = useState('2')
  const [diameter, setDiameter] = useState('0.05')
  const [viscosity, setViscosity] = useState('0.001')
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
        density: Number(density),
        velocity: Number(velocity),
        diameter: Number(diameter),
        viscosity: Number(viscosity),
      }
      const data = await calculateReynolds(payload)
      setResult(data)
      addHistoryEntry({ module: 'Reynolds Number', inputs: payload, outputs: data })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 font-semibold">Reynolds Number</h2>
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <NumberField name="density" label="Density" unit="kg/m³" value={density} onChange={setDensity} />
        <NumberField name="velocity" label="Velocity" unit="m/s" value={velocity} onChange={setVelocity} />
        <NumberField name="diameter" label="Diameter" unit="m" value={diameter} onChange={setDiameter} />
        <NumberField name="viscosity" label="Dynamic Viscosity" unit="Pa·s" value={viscosity} onChange={setViscosity} />
        <div className="col-span-2">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>
      {result && (
        <div className="mt-4 space-y-3">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">Re = </span>
            <span className="font-semibold">{formatNumber(result.reynolds_number)}</span>
            <span className={`ml-3 font-semibold ${REGIME_COLOR[result.flow_regime]}`}>{result.flow_regime}</span>
          </div>
          <AddToReportButton moduleName="Reynolds Number" inputs={{ density, velocity, diameter, viscosity }} outputs={result} />
        </div>
      )}
    </div>
  )
}

const SOLVE_FOR_OPTIONS = [
  { value: 'p2', label: 'P2 (needs v2)' },
  { value: 'v2', label: 'V2 (needs p2)' },
  { value: 'z2', label: 'z2 (needs p2 and v2)' },
]

function BernoulliForm() {
  const [p1, setP1] = useState('100000')
  const [v1, setV1] = useState('2')
  const [z1, setZ1] = useState('0')
  const [z2, setZ2] = useState('0')
  const [density, setDensity] = useState('1000')
  const [solveFor, setSolveFor] = useState('p2')
  const [p2, setP2] = useState('')
  const [v2, setV2] = useState('4')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = { p1: Number(p1), v1: Number(v1), z1: Number(z1), z2: Number(z2), density: Number(density), solve_for: solveFor }
      if (p2 !== '') payload.p2 = Number(p2)
      if (v2 !== '') payload.v2 = Number(v2)
      const data = await solveBernoulli(payload)
      setResult(data)
      addHistoryEntry({ module: 'Bernoulli Equation', inputs: payload, outputs: data })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 font-semibold">Bernoulli Equation</h2>
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4">
        <NumberField name="p1" label="P1" unit="Pa" value={p1} onChange={setP1} />
        <NumberField name="v1" label="V1" unit="m/s" value={v1} onChange={setV1} />
        <NumberField name="z1" label="z1" unit="m" value={z1} onChange={setZ1} />
        <NumberField name="z2" label="z2" unit="m" value={z2} onChange={setZ2} />
        <NumberField name="density" label="Density" unit="kg/m³" value={density} onChange={setDensity} />
        <SelectField name="solveFor" label="Solve For" value={solveFor} onChange={setSolveFor} options={SOLVE_FOR_OPTIONS} />
        <NumberField name="p2" label="P2 (if known)" unit="Pa" value={p2} onChange={setP2} />
        <NumberField name="v2" label="V2 (if known)" unit="m/s" value={v2} onChange={setV2} />
        <div className="col-span-3">
          <LoadingButton loading={loading}>Solve</LoadingButton>
        </div>
      </form>
      {result && (
        <div className="mt-4 space-y-3">
          <div className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {result.solved_for} = {formatNumber(result.value)}
          </div>
          <AddToReportButton
            moduleName="Bernoulli Equation"
            inputs={{ p1, v1, z1, z2, density, solve_for: solveFor }}
            outputs={result}
          />
        </div>
      )}
    </div>
  )
}

export default function FluidMechanics() {
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Fluid Mechanics" description="Reynolds number and the Bernoulli equation." />
      <ReynoldsForm />
      <BernoulliForm />
    </div>
  )
}
