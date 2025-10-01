import React from 'react'
import { Plus, Mail, Phone, Calendar, TrendingUp } from 'lucide-react'
import { useLeads } from '../context/LeadContext'
import LeadCard from './LeadCard'
import QuickStats from './QuickStats'

const Dashboard = () => {
  const { leads, getHotLeads, getOverdueFollowUps, getRevenueForecast } = useLeads()
  
  const hotLeads = getHotLeads()
  const overdueFollowUps = getOverdueFollowUps()
  const recentLeads = leads.slice(0, 6)

  return (
    <div className="p-lg max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-lg">
        <div>
          <h1 className="text-3xl font-semibold text-text mb-2">Dashboard</h1>
          <p className="text-text-muted">Turn cold leads into hot conversations</p>
        </div>
        <button className="btn-primary flex items-center gap-2 mt-4 sm:mt-0">
          <Plus className="w-4 h-4" />
          Add Lead
        </button>
      </div>

      {/* Quick Stats */}
      <QuickStats />

      {/* Hot Leads Alert */}
      {hotLeads.length > 0 && (
        <div className="bg-hot/10 border border-hot/20 rounded-lg p-lg mb-lg">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-hot rounded-lg flex items-center justify-center flex-shrink-0 animate-pulse-glow">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-hot mb-2">
                🔥 {hotLeads.length} Hot Lead{hotLeads.length > 1 ? 's' : ''} Need Your Attention!
              </h3>
              <p className="text-text-muted mb-4">
                These leads have shown strong buying signals. Reach out within 2 hours for best results.
              </p>
              <div className="flex flex-wrap gap-2">
                {hotLeads.slice(0, 3).map(lead => (
                  <span key={lead.id} className="px-3 py-1 bg-hot/20 text-hot rounded-full text-sm">
                    {lead.firstName} {lead.lastName}
                  </span>
                ))}
                {hotLeads.length > 3 && (
                  <span className="px-3 py-1 bg-hot/20 text-hot rounded-full text-sm">
                    +{hotLeads.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overdue Follow-ups */}
      {overdueFollowUps.length > 0 && (
        <div className="bg-danger/10 border border-danger/20 rounded-lg p-lg mb-lg">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-danger rounded-lg flex items-center justify-center flex-shrink-0">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-danger mb-2">
                ⏰ {overdueFollowUps.length} Overdue Follow-up{overdueFollowUps.length > 1 ? 's' : ''}
              </h3>
              <p className="text-text-muted mb-4">
                Don't let these leads go cold. Send a follow-up message now.
              </p>
              <div className="flex flex-wrap gap-2">
                {overdueFollowUps.slice(0, 3).map(lead => (
                  <span key={lead.id} className="px-3 py-1 bg-danger/20 text-danger rounded-full text-sm">
                    {lead.firstName} {lead.lastName}
                  </span>
                ))}
                {overdueFollowUps.length > 3 && (
                  <span className="px-3 py-1 bg-danger/20 text-danger rounded-full text-sm">
                    +{overdueFollowUps.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Leads */}
      <div className="mb-lg">
        <div className="flex items-center justify-between mb-md">
          <h2 className="text-2xl font-semibold text-text">Recent Leads</h2>
          <button className="text-primary hover:text-primary-hover font-medium">
            View All
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-md">
          {recentLeads.map(lead => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        <button className="card hover:scale-102 transition-transform duration-250 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Send Outreach</h3>
              <p className="text-sm text-text-muted">Compose personalized emails</p>
            </div>
          </div>
        </button>

        <button className="card hover:scale-102 transition-transform duration-250 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Schedule Call</h3>
              <p className="text-sm text-text-muted">Book discovery calls</p>
            </div>
          </div>
        </button>

        <button className="card hover:scale-102 transition-transform duration-250 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
              <Plus className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="font-semibold text-text">Import Leads</h3>
              <p className="text-sm text-text-muted">Upload CSV or connect apps</p>
            </div>
          </div>
        </button>

        <button className="card hover:scale-102 transition-transform duration-250 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cold rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-text">View Pipeline</h3>
              <p className="text-sm text-text-muted">Track deal progress</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}

export default Dashboard