import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'

const MODULES = [
  { to: '/unit-converter', label: 'Unit Converter', icon: '🔁', description: 'Length, force, pressure, temperature, energy' },
  { to: '/beam-deflection', label: 'Beam Deflection', icon: '📐', description: 'Shear, moment, and deflection diagrams' },
  { to: '/stress-strain', label: 'Stress & Strain', icon: '🧱', description: 'σ=F/A, ε=ΔL/L, Hooke’s law' },
  { to: '/shaft-design', label: 'Shaft Design', icon: '🛠️', description: 'Torsion, factor of safety, angle of twist' },
  { to: '/thermodynamics', label: 'Thermodynamics', icon: '🌡️', description: 'Ideal gas law, heat transfer' },
  { to: '/fluid-mechanics', label: 'Fluid Mechanics', icon: '💧', description: 'Reynolds number, Bernoulli equation' },
  { to: '/projectile-motion', label: 'Projectile Motion', icon: '🚀', description: 'Range, height, trajectory' },
  { to: '/gear-ratio', label: 'Gear Ratio', icon: '⚙️', description: 'Ratio, output RPM, mechanical advantage' },
  { to: '/materials', label: 'Material Database', icon: '🧪', description: 'Steel, aluminum, copper, brass, titanium' },
  { to: '/graph-plotter', label: 'Graph Plotter', icon: '📈', description: 'Plot arbitrary math expressions' },
  { to: '/reports', label: 'Report Generator', icon: '📄', description: 'Export a PDF of your calculations' },
]

export default function Home() {
  return (
    <div>
      <PageHeader
        title="Engineering Calculator Suite"
        description="Calculations, visualizations, and report generation for common engineering problems."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m) => (
          <Link
            key={m.to}
            to={m.to}
            className="rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-emerald-500"
          >
            <div className="text-2xl">{m.icon}</div>
            <div className="mt-2 font-semibold text-gray-900 dark:text-gray-100">{m.label}</div>
            <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">{m.description}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
