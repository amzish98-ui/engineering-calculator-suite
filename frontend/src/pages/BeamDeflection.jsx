import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import SelectField from '../components/SelectField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ResultsCard from '../components/ResultsCard'
import ChartPanel from '../components/ChartPanel'
import MaterialPicker from '../components/MaterialPicker'
import AddToReportButton from '../components/AddToReportButton'
import { calculateBeamDeflection } from '../api/beamDeflection'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

const SUPPORT_TYPES = [
  { value: 'simply_supported', label: 'Simply Supported' },
  { value: 'cantilever', label: 'Cantilever' },
  { value: 'fixed_fixed', label: 'Fixed-Fixed' },
]

const LOAD_TYPES = [
  { value: 'point', label: 'Point Load (center / free end)' },
  { value: 'udl', label: 'Uniformly Distributed Load' },
]

export default function BeamDeflection() {
  const [length, setLength] = useState('2')
  const [load, setLoad] = useState('1000')
  const [youngsModulus, setYoungsModulus] = useState('200e9')
  const [momentOfInertia, setMomentOfInertia] = useState('8.33e-6')
  const [supportType, setSupportType] = useState('simply_supported')
  const [loadType, setLoadType] = useState('point')
  const [sectionHeight, setSectionHeight] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleMaterialSelect = (material) => {
    if (material) setYoungsModulus(String(material.youngs_modulus))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        length: Number(length),
        load: Number(load),
        youngs_modulus: Number(youngsModulus),
        moment_of_inertia: Number(momentOfInertia),
        support_type: supportType,
        load_type: loadType,
      }
      if (sectionHeight !== '') payload.section_height = Number(sectionHeight)
      const data = await calculateBeamDeflection(payload)
      setResult(data)
      addHistoryEntry({
        module: 'Beam Deflection',
        inputs: payload,
        outputs: { max_deflection: data.max_deflection, max_bending_moment: data.max_bending_moment },
      })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Beam Deflection Calculator"
        description="Shear force, bending moment, and deflection for common support conditions."
      />
      <ErrorBanner message={error} />

      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-gray-800 dark:bg-gray-900">
        <NumberField name="length" label="Beam Length" unit="m" value={length} onChange={setLength} />
        <NumberField
          name="load"
          label={loadType === 'point' ? 'Point Load' : 'Distributed Load'}
          unit={loadType === 'point' ? 'N' : 'N/m'}
          value={load}
          onChange={setLoad}
        />
        <NumberField name="youngsModulus" label="Young's Modulus" unit="Pa" value={youngsModulus} onChange={setYoungsModulus} />
        <NumberField name="momentOfInertia" label="Moment of Inertia" unit="m⁴" value={momentOfInertia} onChange={setMomentOfInertia} />
        <SelectField name="supportType" label="Support Type" value={supportType} onChange={setSupportType} options={SUPPORT_TYPES} />
        <SelectField name="loadType" label="Load Type" value={loadType} onChange={setLoadType} options={LOAD_TYPES} />
        <NumberField
          name="sectionHeight"
          label="Section Height (optional, for stress)"
          unit="m"
          value={sectionHeight}
          onChange={setSectionHeight}
        />
        <MaterialPicker onSelect={handleMaterialSelect} />
        <div className="flex items-end">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>

      {result && (
        <div className="space-y-4">
          <ResultsCard
            items={[
              { label: 'Max Deflection', value: formatNumber(result.max_deflection), unit: 'm' },
              { label: 'Max Bending Moment', value: formatNumber(result.max_bending_moment), unit: 'N·m' },
              { label: 'Max Stress', value: result.max_stress !== null ? formatNumber(result.max_stress) : '—', unit: result.max_stress !== null ? 'Pa' : '' },
              ...Object.entries(result.reactions).map(([key, value]) => ({
                label: key,
                value: formatNumber(value),
                unit: key.startsWith('M') ? 'N·m' : 'N',
              })),
            ]}
          />
          <AddToReportButton
            moduleName="Beam Deflection"
            inputs={{ length, load, youngs_modulus: youngsModulus, moment_of_inertia: momentOfInertia, support_type: supportType, load_type: loadType }}
            outputs={{ max_deflection: result.max_deflection, max_bending_moment: result.max_bending_moment, ...result.reactions }}
            chartData={result.deflection_curve}
            chartTitle="Deflection Curve"
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <ChartPanel title="Shear Force Diagram" data={result.shear_diagram} xLabel="x (m)" yLabel="V (N)" color="#3b82f6" />
            <ChartPanel title="Bending Moment Diagram" data={result.moment_diagram} xLabel="x (m)" yLabel="M (N·m)" color="#f59e0b" />
            <ChartPanel title="Deflection Curve" data={result.deflection_curve} xLabel="x (m)" yLabel="δ (m)" color="#10b981" />
          </div>
        </div>
      )}
    </div>
  )
}
