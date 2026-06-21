import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import NumberField from '../components/NumberField'
import LoadingButton from '../components/LoadingButton'
import ErrorBanner from '../components/ErrorBanner'
import ResultsCard from '../components/ResultsCard'
import ChartPanel from '../components/ChartPanel'
import AddToReportButton from '../components/AddToReportButton'
import { calculateProjectileMotion } from '../api/projectileMotion'
import { formatNumber } from '../utils/format'
import { useHistory } from '../context/HistoryContext'

export default function ProjectileMotion() {
  const [initialVelocity, setInitialVelocity] = useState('20')
  const [launchAngle, setLaunchAngle] = useState('45')
  const [gravity, setGravity] = useState('9.81')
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
        initial_velocity: Number(initialVelocity),
        launch_angle_deg: Number(launchAngle),
        gravity: Number(gravity),
      }
      const data = await calculateProjectileMotion(payload)
      setResult(data)
      addHistoryEntry({
        module: 'Projectile Motion',
        inputs: payload,
        outputs: { max_height: data.max_height, range: data.range, time_of_flight: data.time_of_flight },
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
      <PageHeader title="Projectile Motion Simulator" description="Range, height, time of flight, and trajectory." />
      <ErrorBanner message={error} />
      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-3 dark:border-gray-800 dark:bg-gray-900">
        <NumberField name="initialVelocity" label="Initial Velocity" unit="m/s" value={initialVelocity} onChange={setInitialVelocity} />
        <NumberField name="launchAngle" label="Launch Angle" unit="deg" value={launchAngle} onChange={setLaunchAngle} />
        <NumberField name="gravity" label="Gravity" unit="m/s²" value={gravity} onChange={setGravity} />
        <div className="flex items-end sm:col-span-3">
          <LoadingButton loading={loading}>Calculate</LoadingButton>
        </div>
      </form>

      {result && (
        <div className="space-y-4">
          <ResultsCard
            items={[
              { label: 'Max Height', value: formatNumber(result.max_height), unit: 'm' },
              { label: 'Range', value: formatNumber(result.range), unit: 'm' },
              { label: 'Time of Flight', value: formatNumber(result.time_of_flight), unit: 's' },
            ]}
          />
          <AddToReportButton
            moduleName="Projectile Motion"
            inputs={{ initial_velocity: initialVelocity, launch_angle_deg: launchAngle, gravity }}
            outputs={{ max_height: result.max_height, range: result.range, time_of_flight: result.time_of_flight }}
            chartData={result.trajectory}
            chartTitle="Trajectory"
          />
          <ChartPanel title="Trajectory" data={result.trajectory} xLabel="x (m)" yLabel="y (m)" color="#3b82f6" />
        </div>
      )}
    </div>
  )
}
