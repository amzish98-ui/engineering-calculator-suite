import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/unit-converter', label: 'Unit Converter', icon: '🔁' },
  { to: '/beam-deflection', label: 'Beam Deflection', icon: '📐' },
  { to: '/stress-strain', label: 'Stress & Strain', icon: '🧱' },
  { to: '/shaft-design', label: 'Shaft Design', icon: '🛠️' },
  { to: '/thermodynamics', label: 'Thermodynamics', icon: '🌡️' },
  { to: '/fluid-mechanics', label: 'Fluid Mechanics', icon: '💧' },
  { to: '/projectile-motion', label: 'Projectile Motion', icon: '🚀' },
  { to: '/gear-ratio', label: 'Gear Ratio', icon: '⚙️' },
  { to: '/materials', label: 'Material Database', icon: '🧪' },
  { to: '/graph-plotter', label: 'Graph Plotter', icon: '📈' },
  { to: '/reports', label: 'Report Generator', icon: '📄' },
  { to: '/history', label: 'History', icon: '🕒' },
]

export default function Layout() {
  const { darkMode, toggleDarkMode } = useSettings()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-600 text-white'
        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
    }`

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform overflow-y-auto border-r border-gray-200 bg-white p-4 transition-transform dark:border-gray-800 dark:bg-gray-900 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center gap-2 px-2">
          <span className="text-2xl">📊</span>
          <span className="text-lg font-bold">EngCalc Suite</span>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={navLinkClass}
              onClick={() => setSidebarOpen(false)}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex min-h-screen flex-1 flex-col lg:pl-0">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-gray-900">
          <button
            type="button"
            className="rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            ☰
          </button>
          <div className="hidden lg:block" />
          <button
            type="button"
            onClick={toggleDarkMode}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700"
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </header>

        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
