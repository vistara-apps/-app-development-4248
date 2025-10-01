import React, { useState } from 'react'
import { Plus, Edit, Trash2, Copy, Check } from 'lucide-react'
import { useLeads } from '../context/LeadContext'

const Templates = () => {
  const { templates, setTemplates } = useLeads()
  const [showEditor, setShowEditor] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState(null)
  const [copiedId, setCopiedId] = useState(null)

  const templateTypes = [
    { value: 'intro', label: 'Introduction' },
    { value: 'followup', label: 'Follow-up' },
    { value: 'pricing', label: 'Pricing' },
    { value: 'demo', label: 'Demo Request' },
    { value: 'custom', label: 'Custom' }
  ]

  const defaultTemplate = {
    name: '',
    type: 'intro',
    subject: '',
    body: ''
  }

  const [formData, setFormData] = useState(defaultTemplate)

  const openEditor = (template = null) => {
    if (template) {
      setEditingTemplate(template)
      setFormData(template)
    } else {
      setEditingTemplate(null)
      setFormData(defaultTemplate)
    }
    setShowEditor(true)
  }

  const closeEditor = () => {
    setShowEditor(false)
    setEditingTemplate(null)
    setFormData(defaultTemplate)
  }

  const saveTemplate = () => {
    if (!formData.name || !formData.subject || !formData.body) {
      alert('Please fill in all fields')
      return
    }

    if (editingTemplate) {
      // Update existing template
      setTemplates(prev => prev.map(t => 
        t.id === editingTemplate.id ? { ...formData, id: editingTemplate.id } : t
      ))
    } else {
      // Create new template
      const newTemplate = {
        ...formData,
        id: Date.now().toString(),
        usageCount: 0,
        createdAt: new Date()
      }
      setTemplates(prev => [...prev, newTemplate])
    }
    
    closeEditor()
  }

  const deleteTemplate = (templateId) => {
    if (confirm('Are you sure you want to delete this template?')) {
      setTemplates(prev => prev.filter(t => t.id !== templateId))
    }
  }

  const copyTemplate = (template) => {
    const fullTemplate = `Subject: ${template.subject}\n\n${template.body}`
    navigator.clipboard.writeText(fullTemplate)
    setCopiedId(template.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'intro':
        return 'bg-primary/20 text-primary'
      case 'followup':
        return 'bg-warm/20 text-warm'
      case 'pricing':
        return 'bg-success/20 text-success'
      case 'demo':
        return 'bg-cold/20 text-cold'
      default:
        return 'bg-surface-hover text-text-muted'
    }
  }

  return (
    <div className="p-lg max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-lg">
        <div>
          <h1 className="text-3xl font-semibold text-text mb-2">Email Templates</h1>
          <p className="text-text-muted">Create personalized outreach templates with variables</p>
        </div>
        <button
          onClick={() => openEditor()}
          className="btn-primary flex items-center gap-2 mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4" />
          Create Template
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-md">
        {templates.map(template => (
          <div key={template.id} className="card">
            {/* Template Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-text mb-2">{template.name}</h3>
                <span className={`px-2 py-1 rounded-sm text-sm font-medium capitalize ${getTypeColor(template.type)}`}>
                  {template.type}
                </span>
              </div>
              
              <div className="flex gap-1">
                <button
                  onClick={() => copyTemplate(template)}
                  className="p-2 hover:bg-surface-hover rounded-md transition-colors"
                  title="Copy template"
                >
                  {copiedId === template.id ? (
                    <Check className="w-4 h-4 text-success" />
                  ) : (
                    <Copy className="w-4 h-4 text-text-muted" />
                  )}
                </button>
                <button
                  onClick={() => openEditor(template)}
                  className="p-2 hover:bg-surface-hover rounded-md transition-colors"
                  title="Edit template"
                >
                  <Edit className="w-4 h-4 text-text-muted" />
                </button>
                <button
                  onClick={() => deleteTemplate(template.id)}
                  className="p-2 hover:bg-surface-hover rounded-md transition-colors"
                  title="Delete template"
                >
                  <Trash2 className="w-4 h-4 text-danger" />
                </button>
              </div>
            </div>

            {/* Subject Preview */}
            <div className="mb-3">
              <p className="text-xs text-text-muted mb-1">Subject</p>
              <p className="text-sm text-text font-medium">{template.subject}</p>
            </div>

            {/* Body Preview */}
            <div className="mb-4">
              <p className="text-xs text-text-muted mb-1">Preview</p>
              <p className="text-sm text-text-muted line-clamp-3">
                {template.body}
              </p>
            </div>

            {/* Usage Stats */}
            <div className="text-xs text-text-muted">
              Used {template.usageCount || 0} times
            </div>
          </div>
        ))}

        {templates.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 bg-surface-hover rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold text-text mb-2">No templates yet</h3>
            <p className="text-text-muted mb-4">Create your first email template to speed up outreach</p>
            <button
              onClick={() => openEditor()}
              className="btn-primary"
            >
              Create Template
            </button>
          </div>
        )}
      </div>

      {/* Template Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-lg border-b border-border">
              <h2 className="text-xl font-semibold text-text">
                {editingTemplate ? 'Edit Template' : 'Create New Template'}
              </h2>
              <button
                onClick={closeEditor}
                className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5 text-text-muted rotate-45" />
              </button>
            </div>

            <div className="p-lg space-y-md">
              {/* Template Name */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Template Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:outline-none focus:border-primary"
                  placeholder="e.g., Initial Response, Follow-up Warm Lead"
                />
              </div>

              {/* Template Type */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Template Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:outline-none focus:border-primary"
                >
                  {templateTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subject Line */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Subject Line
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:outline-none focus:border-primary"
                  placeholder="Thanks for your interest, {{firstName}}!"
                />
              </div>

              {/* Email Body */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Email Body
                </label>
                <textarea
                  value={formData.body}
                  onChange={(e) => setFormData(prev => ({ ...prev, body: e.target.value }))}
                  className="w-full h-64 px-3 py-2 bg-bg border border-border rounded-md text-text resize-none focus:outline-none focus:border-primary"
                  placeholder="Hi {{firstName}},

Thanks for reaching out about LeadFlame! I see you're from {{company}} and are looking for {{painPoint}}.

I'd love to show you how we can help. Would you be available for a quick 15-minute demo this week?

Best regards,
Your Name"
                />
              </div>

              {/* Variables Help */}
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <h4 className="font-medium text-primary mb-2">💡 Available Variables</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <code className="text-primary">{{`{firstName}`}}</code> - Lead's first name
                  </div>
                  <div>
                    <code className="text-primary">{{`{lastName}`}}</code> - Lead's last name
                  </div>
                  <div>
                    <code className="text-primary">{{`{company}`}}</code> - Lead's company
                  </div>
                  <div>
                    <code className="text-primary">{{`{painPoint}`}}</code> - Extracted from message
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={closeEditor}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={saveTemplate}
                  className="btn-primary flex-1"
                >
                  {editingTemplate ? 'Update Template' : 'Create Template'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Templates