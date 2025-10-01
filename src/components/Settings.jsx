import React, { useState } from 'react'
import { 
  User, 
  Mail, 
  Building, 
  CreditCard, 
  Bell, 
  Zap,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react'
import { useLeads } from '../context/LeadContext'

const Settings = () => {
  const { user, setUser } = useLeads()
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard }
  ]

  const forwardingEmail = `leads@${user.email.split('@')[0]}.leadflame.co`

  const copyForwardingEmail = () => {
    navigator.clipboard.writeText(forwardingEmail)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const plans = [
    {
      name: 'Starter',
      price: '$19',
      leads: '100 leads/month',
      features: ['Email forwarding', 'Basic templates', 'Lead scoring'],
      current: user.subscriptionTier === 'starter'
    },
    {
      name: 'Pro',
      price: '$49',
      leads: '500 leads/month',
      features: ['Everything in Starter', 'Gmail integration', 'Advanced analytics'],
      current: user.subscriptionTier === 'pro'
    },
    {
      name: 'Growth',
      price: '$99',
      leads: 'Unlimited leads',
      features: ['Everything in Pro', 'API access', 'Team collaboration'],
      current: user.subscriptionTier === 'growth'
    }
  ]

  const renderProfileTab = () => (
    <div className="space-y-lg">
      <div>
        <h3 className="text-lg font-semibold text-text mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={user.name}
              onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:outline-none focus:border-primary"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Email
            </label>
            <input
              type="email"
              value={user.email}
              onChange={(e) => setUser(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:outline-none focus:border-primary"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-text mb-2">
              Company
            </label>
            <input
              type="text"
              value={user.company}
              onChange={(e) => setUser(prev => ({ ...prev, company: e.target.value }))}
              className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        
        <button className="btn-primary mt-4">
          Save Changes
        </button>
      </div>
    </div>
  )

  const renderIntegrationsTab = () => (
    <div className="space-y-lg">
      {/* Email Forwarding */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="font-semibold text-text mb-2">Email Forwarding</h4>
            <p className="text-text-muted">Forward emails to this address to auto-import leads</p>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Mail className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <div className="flex items-center gap-2 p-3 bg-bg border border-border rounded-md">
          <code className="text-text flex-1">{forwardingEmail}</code>
          <button
            onClick={copyForwardingEmail}
            className="p-2 hover:bg-surface-hover rounded-md transition-colors"
            title="Copy forwarding email"
          >
            {copiedEmail ? (
              <Check className="w-4 h-4 text-success" />
            ) : (
              <Copy className="w-4 h-4 text-text-muted" />
            )}
          </button>
        </div>
      </div>

      {/* Gmail Integration */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="font-semibold text-text mb-2">Gmail Integration</h4>
            <p className="text-text-muted">Send emails directly from your Gmail account</p>
          </div>
          <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
            <Mail className="w-6 h-6 text-success" />
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-success font-medium">✓ Connected</span>
          <button className="btn-secondary">
            Reconnect
          </button>
        </div>
      </div>

      {/* Zapier Integration */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h4 className="font-semibold text-text mb-2">Zapier Integration</h4>
            <p className="text-text-muted">Connect 5,000+ apps to auto-import leads</p>
          </div>
          <div className="w-12 h-12 bg-warm/10 rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-warm" />
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="p-3 bg-bg border border-border rounded-md">
            <p className="text-sm text-text-muted mb-1">Webhook URL</p>
            <code className="text-text text-sm">https://api.leadflame.co/webhooks/user-123</code>
          </div>
          
          <button className="btn-secondary flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            Open Zapier
          </button>
        </div>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-lg">
      <div>
        <h3 className="text-lg font-semibold text-text mb-4">Notification Preferences</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-text">Hot Lead Alerts</h4>
              <p className="text-sm text-text-muted">Get notified when hot leads are detected</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-text">Follow-up Reminders</h4>
              <p className="text-sm text-text-muted">Daily email with overdue follow-ups</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-text">Weekly Digest</h4>
              <p className="text-sm text-text-muted">Sunday summary of your pipeline</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderBillingTab = () => (
    <div className="space-y-lg">
      {/* Current Plan */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold text-text mb-1">Current Plan</h4>
            <p className="text-text-muted">Pro - $49/month</p>
          </div>
          <span className="px-3 py-1 bg-success/20 text-success rounded-full text-sm font-medium">
            Active
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-text-muted">Leads Used</span>
            <p className="text-text font-medium">127 / 500</p>
          </div>
          <div>
            <span className="text-text-muted">Next Billing</span>
            <p className="text-text font-medium">Jan 15, 2024</p>
          </div>
        </div>
      </div>

      {/* Available Plans */}
      <div>
        <h3 className="text-lg font-semibold text-text mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-md">
          {plans.map(plan => (
            <div key={plan.name} className={`card border-2 ${plan.current ? 'border-primary' : 'border-border'}`}>
              <div className="text-center mb-4">
                <h4 className="font-semibold text-text mb-1">{plan.name}</h4>
                <div className="text-2xl font-bold text-text mb-1">{plan.price}</div>
                <p className="text-sm text-text-muted">{plan.leads}</p>
              </div>
              
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-text-muted">
                    <div className="w-1.5 h-1.5 bg-success rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full ${plan.current ? 'btn-secondary' : 'btn-primary'}`}>
                {plan.current ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab()
      case 'integrations':
        return renderIntegrationsTab()
      case 'notifications':
        return renderNotificationsTab()
      case 'billing':
        return renderBillingTab()
      default:
        return renderProfileTab()
    }
  }

  return (
    <div className="p-lg max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-lg">
        <h1 className="text-3xl font-semibold text-text mb-2">Settings</h1>
        <p className="text-text-muted">Manage your account and integrations</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-lg">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-muted hover:text-text hover:bg-surface-hover'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}

export default Settings