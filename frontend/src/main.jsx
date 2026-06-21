import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { SettingsProvider } from './context/SettingsContext.jsx'
import { ProjectProvider } from './context/ProjectContext.jsx'
import { HistoryProvider } from './context/HistoryContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <HistoryProvider>
          <ProjectProvider>
            <App />
          </ProjectProvider>
        </HistoryProvider>
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>,
)
