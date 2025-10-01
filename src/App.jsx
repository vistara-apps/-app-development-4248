import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Pipeline from './components/Pipeline'
import Templates from './components/Templates'
import Settings from './components/Settings'
import { LeadProvider } from './context/LeadContext'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'pipeline':
        return <Pipeline />
      case 'templates':
        return <Templates />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <LeadProvider>
      <div className="flex h-screen bg-bg">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </LeadProvider>
  )
}

export default App