import React from 'react'
import { TrendingUp, Users, DollarSign, Clock } from 'lucide-react'
import { useLeads } from '../context/LeadContext'

const QuickStats = () => {
  const { leads, getHotLeads, getRevenueForecast } = useLeads()
  
  const totalLeads = leads.length
  const hotLeads = getHotLeads().length
  const forecast = getRevenueForecast()
  const responseRate = Math.round((leads.filter(l => l.status === 'contacted').length / totalLeads) * 100)

  const stats = [
    {
      label: 'Total Leads',
      value: totalLeads,
      icon: Users,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Hot Leads',
      value: hotLeads,
      icon: TrendingUp,
      color: 'text-hot',
      bgColor: 'bg-hot/10'
    },
    {
      label: 'Revenue Forecast',
      value: `$${forecast.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Response Rate',
      value: `${responseRate}%`,
      icon: Clock,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mb-lg">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-muted mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-text">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bgColor}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default QuickStats