import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ResultsCard from '../components/ResultsCard'
import ChartPanel from '../components/ChartPanel'
import MaterialPicker from '../components/MaterialPicker'
import AddToReportButton from '../components/AddToReportButton'
import { calculateShaftDesign } from '../api/shaftDesign'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

export default function ShaftDesign() {
  const [torque, setTorque] = useState('500')
  const [diameter, setDiameter] = useState('0.02')
  const [length, setLength] = useState('1')
  const [shearModulus, setShearModulus] = useState('79.3e9')
  const [yieldStrength, setYieldStrength] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleMaterialSelect = (material) => {
    if (material) {
      setShearModulus(String(material.shear_modulus))
      setYieldStrength(String(material.yield_strength))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        torque: Number(torque),
        diameter: Number(diameter),
        length: Number(length),
        shear_modulus: Number(shearModulus),
      }
      if (yieldStrength !== '') payload.yield_strength = Number(yieldStrength)
      const data = await calculateShaftDesign(payload)
      setResult(data)
      addHistoryEntry({
        module: 'Shaft Design',
        inputs: payload,
        outputs: { shear_stress: data.shear_stress, angle_of_twist: data.angle_of_twist },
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
        title="Shaft Design Calculator"
        description="Shear stress, angle of twist, and factor of safety for a solid circular shaft (factor of safety uses the Tresca approximation τ_yield ≈ 0.5·σ_yield)."
      />
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-3 dark:border-gray-800 dark:bg-gray-900">
        <NumberField name="torque" label="Torque" unit="N·m" value={torque} onChange={setTorque} />
        <NumberField name="diameter" label="Diameter" unit="m" value={diameter} onChange={setDiameter} />
        <NumberField name="length" label="Shaft Length" unit="m" value={length} onChange={setLength} />
        <NumberField name="shearModulus" label="Shear Modulus" unit="Pa" value={shearModulus} onChange={setShearModulus} />
        <NumberField name="yieldStrength" label="Yield Strength (optional, for FOS)" unit="Pa" value={yieldStrength} onChange={setYieldStrength} />
        <MaterialPicker onSelect={handleMaterialSelect} />
        <div className="flex items-end">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>

      {result && (
        <div className="space-y-4">
          <ResultsCard
            items={[
              { label: 'Shear Stress', value: formatNumber(result.shear_stress), unit: 'Pa' },
              { label: 'Angle of Twist', value: formatNumber(result.angle_of_twist), unit: 'deg' },
              { label: 'Factor of Safety', value: result.factor_of_safety !== null ? formatNumber(result.factor_of_safety) : '—', unit: '' },
            ]}
          />
          <AddToReportButton
            moduleName="Shaft Design"
            inputs={{ torque, diameter, length, shear_modulus: shearModulus }}
            outputs={{ shear_stress: result.shear_stress, angle_of_twist: result.angle_of_twist, factor_of_safety: result.factor_of_safety ?? 'N/A' }}
            chartData={result.torsion_distribution.map((p) => ({ x: p.radius, y: p.shear_stress }))}
            chartTitle="Torsion Distribution"
          />
          <ChartPanel
            title="Torsion Distribution"
            data={result.torsion_distribution.map((p) => ({ x: p.radius, y: p.shear_stress }))}
            xLabel="radius (m)"
            yLabel="τ (Pa)"
            color="#8b5cf6"
          />
        </div>
      )}
    </div>
  )
}
