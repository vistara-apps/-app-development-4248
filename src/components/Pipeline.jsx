import React from 'react'
import { useLeads } from '../context/LeadContext'
import { TrendingUp, Users, DollarSign } from 'lucide-react'

const Pipeline = () => {
  const { leads, getLeadsByStatus, updateLeadStatus, getRevenueForecast } = useLeads()
  
  const columns = [
    { id: 'new', title: 'New Leads', color: 'border-accent' },
    { id: 'contacted', title: 'Contacted', color: 'border-cold' },
    { id: 'in_discussion', title: 'In Discussion', color: 'border-warm' },
    { id: 'won', title: 'Won', color: 'border-success' },
    { id: 'lost', title: 'Lost', color: 'border-danger' }
  ]

  const handleDragStart = (e, leadId) => {
    e.dataTransfer.setData('text/plain', leadId)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e, newStatus) => {
    e.preventDefault()
    const leadId = e.dataTransfer.getData('text/plain')
    updateLeadStatus(leadId, newStatus)
  }

  const getScoreIcon = (score) => {
    switch (score) {
      case 'hot':
        return '🔥'
      case 'warm':
        return '🟡'
      case 'cold':
        return '❄️'
      default:
        return '📧'
    }
  }

  return (
    <div className="p-lg max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-lg">
        <div>
          <h1 className="text-3xl font-semibold text-text mb-2">Sales Pipeline</h1>
          <p className="text-text-muted">Track your deals from lead to close</p>
        </div>
      </div>

      {/* Pipeline Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md mb-lg">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted mb-1">Active Deals</p>
              <p className="text-2xl font-bold text-text">
                {leads.filter(l => !['won', 'lost'].includes(l.status)).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted mb-1">Revenue Forecast</p>
              <p className="text-2xl font-bold text-text">${getRevenueForecast().toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-muted mb-1">Win Rate</p>
              <p className="text-2xl font-bold text-text">
                {Math.round((getLeadsByStatus('won').length / Math.max(leads.length, 1)) * 100)}%
              </p>
            </div>
            <div className="w-12 h-12 bg-warm/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-warm" />
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-md">
        {columns.map(column => {
          const columnLeads = getLeadsByStatus(column.id)
          
          return (
            <div key={column.id} className="flex flex-col">
              {/* Column Header */}
              <div className={`card border-t-4 ${column.color} mb-md`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-text">{column.title}</h3>
                  <span className="px-2 py-1 bg-surface-hover rounded-full text-sm text-text-muted">
                    {columnLeads.length}
                  </span>
                </div>
              </div>

              {/* Column Content */}
              <div
                className="flex-1 space-y-3 min-h-96 p-2 rounded-lg border-2 border-dashed border-border/50"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                {columnLeads.map(lead => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, lead.id)}
                    className="card cursor-move hover:shadow-card-hover transition-all duration-250 border border-border hover:border-primary/50"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-medium text-text">
                          {lead.firstName} {lead.lastName}
                        </h4>
                        {lead.company && (
                          <p className="text-sm text-text-muted">{lead.company}</p>
                        )}
                      </div>
                      <span className="text-lg" title={`${lead.score} lead`}>
                        {getScoreIcon(lead.score)}
                      </span>
                    </div>

                    <div className="text-sm text-text-muted mb-2">
                      {lead.email}
                    </div>

                    {lead.score !== 'cold' && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {Object.entries(lead.scoreSignals).map(([signal, present]) => 
                          present && (
                            <span key={signal} className="px-2 py-1 bg-success/20 text-success text-xs rounded-sm capitalize">
                              {signal}
                            </span>
                          )
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span className="capitalize">{lead.source}</span>
                      <span>
                        {new Date(lead.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                ))}
                
                {columnLeads.length === 0 && (
                  <div className="flex items-center justify-center h-32 text-text-muted">
                    <p className="text-sm">Drop leads here</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Pipeline Tips */}
      <div className="mt-lg p-lg bg-surface/50 border border-border rounded-lg">
        <h3 className="font-semibold text-text mb-3">💡 Pipeline Tips</h3>
        <ul className="space-y-2 text-sm text-text-muted">
          <li>• Drag and drop leads between columns to update their status</li>
          <li>• Focus on hot leads (🔥) first - they have the highest close probability</li>
          <li>• Follow up with contacted leads within 48 hours for best results</li>
          <li>• Use buy signals to prioritize your outreach efforts</li>
        </ul>
      </div>
    </div>
  )
}

export default Pipeline