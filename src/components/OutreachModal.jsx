import React, { useState } from 'react'
import { X, Copy, Send, Check } from 'lucide-react'
import { useLeads } from '../context/LeadContext'

const OutreachModal = ({ lead, onClose }) => {
  const { templates, addInteraction } = useLeads()
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0])
  const [customMessage, setCustomMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const fillTemplate = (template) => {
    if (!template) return ''
    
    // Extract pain point from lead message (simple keyword matching)
    const painPoint = extractPainPoint(lead.rawMessage)
    
    return template.body
      .replace(/{{firstName}}/g, lead.firstName)
      .replace(/{{lastName}}/g, lead.lastName)
      .replace(/{{company}}/g, lead.company || 'your company')
      .replace(/{{painPoint}}/g, painPoint)
  }

  const extractPainPoint = (message) => {
    const painKeywords = [
      'need', 'looking for', 'struggling with', 'problem', 'challenge',
      'difficult', 'help', 'solution', 'issue', 'budget', 'team', 'process'
    ]
    
    // Simple extraction - find sentences with pain keywords
    const sentences = message.split(/[.!?]+/)
    for (const sentence of sentences) {
      for (const keyword of painKeywords) {
        if (sentence.toLowerCase().includes(keyword)) {
          return sentence.trim() || 'your current challenges'
        }
      }
    }
    return 'streamlining your workflow'
  }

  const finalMessage = customMessage || fillTemplate(selectedTemplate)

  const copyToClipboard = () => {
    const fullMessage = `Subject: ${selectedTemplate.subject.replace(/{{firstName}}/g, lead.firstName).replace(/{{company}}/g, lead.company || 'your company')}\n\n${finalMessage}`
    navigator.clipboard.writeText(fullMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sendMessage = () => {
    // In a real app, this would integrate with Gmail/Outlook API
    addInteraction(lead.id, {
      type: 'email_sent',
      content: finalMessage,
      template: selectedTemplate.name
    })
    setSent(true)
    setTimeout(() => {
      onClose()
    }, 1500)
  }

  if (sent) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-surface border border-border rounded-lg p-lg max-w-md w-full text-center">
          <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-text mb-2">Message Sent!</h3>
          <p className="text-text-muted">Your outreach to {lead.firstName} has been logged and a follow-up reminder has been scheduled.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface border border-border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-lg border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-text">
              Send Outreach to {lead.firstName} {lead.lastName}
            </h2>
            <p className="text-text-muted">{lead.email} • {lead.company}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        <div className="p-lg">
          {/* Template Selector */}
          <div className="mb-lg">
            <label className="block text-sm font-medium text-text mb-2">
              Choose Template
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {templates.map(template => (
                <button
                  key={template.id}
                  onClick={() => {
                    setSelectedTemplate(template)
                    setCustomMessage('')
                  }}
                  className={`p-4 rounded-lg border text-left transition-colors ${
                    selectedTemplate.id === template.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-border-hover'
                  }`}
                >
                  <h4 className="font-medium text-text mb-1">{template.name}</h4>
                  <p className="text-sm text-text-muted capitalize">{template.type}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Message Preview/Editor */}
          <div className="mb-lg">
            <label className="block text-sm font-medium text-text mb-2">
              Message Preview
            </label>
            
            {/* Subject Line */}
            <div className="mb-4">
              <label className="block text-xs text-text-muted mb-1">Subject</label>
              <div className="px-3 py-2 bg-bg border border-border rounded-md text-text">
                {selectedTemplate.subject
                  .replace(/{{firstName}}/g, lead.firstName)
                  .replace(/{{company}}/g, lead.company || 'your company')}
              </div>
            </div>

            {/* Message Body */}
            <div>
              <label className="block text-xs text-text-muted mb-1">Message</label>
              <textarea
                value={finalMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full h-64 px-3 py-2 bg-bg border border-border rounded-md text-text resize-none focus:outline-none focus:border-primary"
                placeholder="Your message will appear here..."
              />
            </div>
          </div>

          {/* Buy Signals Context */}
          {lead.score !== 'cold' && (
            <div className="mb-lg p-4 bg-success/10 border border-success/20 rounded-lg">
              <h4 className="font-medium text-success mb-2">💡 Buy Signals Detected</h4>
              <p className="text-sm text-text-muted mb-2">
                This lead has shown these buying signals:
              </p>
              <div className="flex flex-wrap gap-2">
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

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={copyToClipboard}
              className="btn-secondary flex items-center justify-center gap-2 flex-1"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy to Clipboard
                </>
              )}
            </button>
            
            <button
              onClick={sendMessage}
              className="btn-primary flex items-center justify-center gap-2 flex-1"
            >
              <Send className="w-4 h-4" />
              Send via Gmail
            </button>
          </div>

          <p className="text-xs text-text-muted mt-3 text-center">
            💡 Tip: Personalize the message based on their buy signals for better response rates
          </p>
        </div>
      </div>
    </div>
  )
}

export default OutreachModal