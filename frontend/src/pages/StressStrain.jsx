import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ResultsCard from '../components/ResultsCard'
import MaterialPicker from '../components/MaterialPicker'
import AddToReportButton from '../components/AddToReportButton'
import { calculateStressStrain } from '../api/stressStrain'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

export default function StressStrain() {
  const [force, setForce] = useState('1000')
  const [area, setArea] = useState('0.01')
  const [originalLength, setOriginalLength] = useState('2')
  const [changeInLength, setChangeInLength] = useState('0.001')
  const [elasticModulus, setElasticModulus] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addHistoryEntry } = useHistory()

  const handleMaterialSelect = (material) => {
    if (material) {
      setElasticModulus(String(material.youngs_modulus))
      setChangeInLength('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const payload = {
        force: Number(force),
        area: Number(area),
        original_length: Number(originalLength),
      }
      if (changeInLength !== '') payload.change_in_length = Number(changeInLength)
      if (elasticModulus !== '') payload.elastic_modulus = Number(elasticModulus)
      const data = await calculateStressStrain(payload)
      setResult(data)
      addHistoryEntry({ module: 'Stress & Strain', inputs: payload, outputs: { stress: data.stress, strain: data.strain } })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <PageHeader title="Stress & Strain Calculator" description="σ=F/A, ε=ΔL/L, σ=Eε. Provide a measured elongation, or a material/modulus to compute it." />
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 dark:border-gray-800 dark:bg-gray-900">
        <NumberField name="force" label="Force" unit="N" value={force} onChange={setForce} />
        <NumberField name="area" label="Cross-sectional Area" unit="m²" value={area} onChange={setArea} />
        <NumberField name="originalLength" label="Original Length" unit="m" value={originalLength} onChange={setOriginalLength} />
        <NumberField
          name="changeInLength"
          label="Measured Elongation (optional)"
          unit="m"
          value={changeInLength}
          onChange={(v) => {
            setChangeInLength(v)
            if (v !== '') setElasticModulus('')
          }}
        />
        <NumberField
          name="elasticModulus"
          label="Elastic Modulus (optional)"
          unit="Pa"
          value={elasticModulus}
          onChange={(v) => {
            setElasticModulus(v)
            if (v !== '') setChangeInLength('')
          }}
        />
        <MaterialPicker onSelect={handleMaterialSelect} />
        <div className="flex items-end sm:col-span-2">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>

      {result && (
        <div className="space-y-4">
          <ResultsCard
            items={[
              { label: 'Stress', value: formatNumber(result.stress), unit: 'Pa' },
              { label: 'Strain', value: formatNumber(result.strain), unit: '' },
              { label: 'Elongation', value: formatNumber(result.elongation), unit: 'm' },
            ]}
          />
          <AddToReportButton
            moduleName="Stress & Strain"
            inputs={{ force, area, original_length: originalLength }}
            outputs={{ stress: result.stress, strain: result.strain, elongation: result.elongation }}
          />
        </div>
      )}
    </div>
  )
}
