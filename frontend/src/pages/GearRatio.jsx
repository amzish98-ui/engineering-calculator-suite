import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ResultsCard from '../components/ResultsCard'
import AddToReportButton from '../components/AddToReportButton'
import { calculateGearRatio } from '../api/gearRatio'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

export default function GearRatio() {
  const [driverTeeth, setDriverTeeth] = useState('20')
  const [drivenTeeth, setDrivenTeeth] = useState('40')
  const [inputRpm, setInputRpm] = useState('1000')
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
        driver_teeth: Number(driverTeeth),
        driven_teeth: Number(drivenTeeth),
        input_rpm: Number(inputRpm),
      }
      const data = await calculateGearRatio(payload)
      setResult(data)
      addHistoryEntry({ module: 'Gear Ratio', inputs: payload, outputs: data })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl">
      <PageHeader title="Gear Ratio Calculator" description="Ratio, output RPM, and mechanical advantage for a simple gear pair." />
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-3 dark:border-gray-800 dark:bg-gray-900">
        <NumberField name="driverTeeth" label="Driver Teeth" value={driverTeeth} onChange={setDriverTeeth} />
        <NumberField name="drivenTeeth" label="Driven Teeth" value={drivenTeeth} onChange={setDrivenTeeth} />
        <NumberField name="inputRpm" label="Input RPM" value={inputRpm} onChange={setInputRpm} />
        <div className="flex items-end sm:col-span-3">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>

      {result && (
        <div className="space-y-4">
          <ResultsCard
            items={[
              { label: 'Gear Ratio', value: formatNumber(result.gear_ratio), unit: ':1' },
              { label: 'Output RPM', value: formatNumber(result.output_rpm), unit: 'rpm' },
              { label: 'Mechanical Advantage', value: formatNumber(result.mechanical_advantage), unit: '' },
            ]}
          />
          <AddToReportButton
            moduleName="Gear Ratio"
            inputs={{ driver_teeth: driverTeeth, driven_teeth: drivenTeeth, input_rpm: inputRpm }}
            outputs={{ gear_ratio: result.gear_ratio, output_rpm: result.output_rpm, mechanical_advantage: result.mechanical_advantage }}
          />
        </div>
      )}
    </div>
  )
}
