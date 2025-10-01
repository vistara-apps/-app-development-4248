import React from 'react'
import { 
  LayoutDashboard, 
  GitBranch, 
  FileText, 
  Settings, 
  Flame,
  Users,
  TrendingUp
} from 'lucide-react'
import { useLeads } from '../context/LeadContext'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { getHotLeads, getOverdueFollowUps } = useLeads()
  
  const hotLeadsCount = getHotLeads().length
  const overdueCount = getOverdueFollowUps().length

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: overdueCount > 0 ? overdueCount : null
    },
    {
      id: 'pipeline',
      label: 'Pipeline',
      icon: GitBranch,
      badge: hotLeadsCount > 0 ? hotLeadsCount : null
    },
    {
      id: 'templates',
      label: 'Templates',
      icon: FileText
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings
    }
  ]

  return (
    <aside className="w-64 bg-surface border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-lg border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">LeadFlame</h1>
            <p className="text-xs text-text-muted">Solo Founder CRM</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-md">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors duration-250 ${
                    isActive 
                      ? 'bg-primary text-white' 
                      : 'text-text-muted hover:text-text hover:bg-surface-hover'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                  {item.badge && (
                    <span className={`ml-auto px-2 py-1 text-xs rounded-full ${
                      item.id === 'dashboard' 
                        ? 'bg-danger text-white'
                        : 'bg-hot text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Stats */}
      <div className="p-md border-t border-border">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">Total Leads</span>
            <span className="text-text font-medium">12</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">This Month</span>
            <span className="text-success font-medium">+4</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">Plan</span>
            <span className="text-accent font-medium">Pro</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar