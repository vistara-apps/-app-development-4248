import React, { useState } from 'react'
import { 
  Mail, 
  Phone, 
  Building, 
  Calendar, 
  MessageSquare,
  Copy,
  Check
} from 'lucide-react'
import { useLeads } from '../context/LeadContext'
import OutreachModal from './OutreachModal'

const LeadCard = ({ lead }) => {
  const { updateLeadStatus } = useLeads()
  const [showOutreach, setShowOutreach] = useState(false)
  const [copied, setCopied] = useState(false)

  const getScoreConfig = (score) => {
    switch (score) {
      case 'hot':
        return {
          label: '🔥 Hot',
          className: 'score-hot',
          borderClass: 'border-hot animate-pulse-glow'
        }
      case 'warm':
        return {
          label: '🟡 Warm',
          className: 'score-warm',
          borderClass: 'border-warm'
        }
      case 'cold':
        return {
          label: '❄️ Cold',
          className: 'score-cold',
          borderClass: 'border-cold'
        }
      default:
        return {
          label: 'Unknown',
          className: 'score-cold',
          borderClass: 'border-border'
        }
    }
  }

  const getSourceIcon = (source) => {
    switch (source) {
      case 'email':
        return <Mail className="w-4 h-4" />
      case 'linkedin':
        return <Building className="w-4 h-4" />
      case 'form':
        return <MessageSquare className="w-4 h-4" />
      default:
        return <Mail className="w-4 h-4" />
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Never'
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const scoreConfig = getScoreConfig(lead.score)

  const copyEmail = () => {
    navigator.clipboard.writeText(lead.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getNextFollowUpStatus = () => {
    if (!lead.nextFollowUpDate) return null
    
    const now = new Date()
    const followUpDate = new Date(lead.nextFollowUpDate)
    const diffTime = followUpDate - now
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays < 0) {
      return { text: 'Overdue', className: 'text-danger' }
    } else if (diffDays === 0) {
      return { text: 'Today', className: 'text-accent' }
    } else if (diffDays === 1) {
      return { text: 'Tomorrow', className: 'text-accent' }
    } else {
      return { text: `${diffDays} days`, className: 'text-text-muted' }
    }
  }

  const followUpStatus = getNextFollowUpStatus()

  return (
    <>
      <div className={`card border-2 ${scoreConfig.borderClass} hover:scale-102 transition-all duration-250`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-text">
                {lead.firstName} {lead.lastName}
              </h3>
              <span className={scoreConfig.className}>
                {scoreConfig.label}
              </span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-text-muted mb-1">
              {getSourceIcon(lead.source)}
              <span className="capitalize">{lead.source}</span>
            </div>
            
            {lead.company && (
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <Building className="w-4 h-4" />
                <span>{lead.company}</span>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted truncate flex-1">
              {lead.email}
            </span>
            <button
              onClick={copyEmail}
              className="ml-2 p-1 hover:bg-surface-hover rounded transition-colors"
              title="Copy email"
            >
              {copied ? (
                <Check className="w-4 h-4 text-success" />
              ) : (
                <Copy className="w-4 h-4 text-text-muted" />
              )}
            </button>
          </div>
        </div>

        {/* Message Preview */}
        <div className="mb-4">
          <p className="text-sm text-text-muted line-clamp-2">
            {lead.rawMessage}
          </p>
        </div>

        {/* Buy Signals */}
        {lead.score !== 'cold' && (
          <div className="mb-4">
            <p className="text-xs text-text-muted mb-2">Buy Signals:</p>
            <div className="flex flex-wrap gap-1">
              {Object.entries(lead.scoreSignals).map(([signal, present]) => 
                present && (
                  <span key={signal} className="px-2 py-1 bg-success/20 text-success text-xs rounded-sm capitalize">
                    {signal}
                  </span>
                )
              )}
            </div>
          </div>
        )}

        {/* Follow-up Status */}
        {followUpStatus && (
          <div className="flex items-center gap-2 mb-4 text-sm">
            <Calendar className="w-4 h-4 text-text-muted" />
            <span className="text-text-muted">Follow up:</span>
            <span className={followUpStatus.className}>{followUpStatus.text}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowOutreach(true)}
            className="btn-primary flex-1 text-sm"
          >
            Send Outreach
          </button>
          <button
            onClick={() => updateLeadStatus(lead.id, 'contacted')}
            className="btn-secondary px-3"
            title="Mark as contacted"
          >
            <Phone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showOutreach && (
        <OutreachModal 
          lead={lead} 
          onClose={() => setShowOutreach(false)} 
        />
      )}
    </>
  )
}

export default LeadCard