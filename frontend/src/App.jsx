import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import UnitConverter from './pages/UnitConverter'
import Materials from './pages/Materials'
import BeamDeflection from './pages/BeamDeflection'
import StressStrain from './pages/StressStrain'
import ShaftDesign from './pages/ShaftDesign'
import Thermodynamics from './pages/Thermodynamics'
import FluidMechanics from './pages/FluidMechanics'
import ProjectileMotion from './pages/ProjectileMotion'
import GearRatio from './pages/GearRatio'
import GraphPlotter from './pages/GraphPlotter'
import Reports from './pages/Reports'
import History from './pages/History'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/unit-converter" element={<UnitConverter />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/beam-deflection" element={<BeamDeflection />} />
        <Route path="/stress-strain" element={<StressStrain />} />
        <Route path="/shaft-design" element={<ShaftDesign />} />
        <Route path="/thermodynamics" element={<Thermodynamics />} />
        <Route path="/fluid-mechanics" element={<FluidMechanics />} />
        <Route path="/projectile-motion" element={<ProjectileMotion />} />
        <Route path="/gear-ratio" element={<GearRatio />} />
        <Route path="/graph-plotter" element={<GraphPlotter />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/history" element={<History />} />
      </Route>
    </Routes>
  )
}

export default App
