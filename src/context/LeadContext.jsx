import React, { createContext, useContext, useState, useEffect } from 'react'

const LeadContext = createContext()

export const useLeads = () => {
  const context = useContext(LeadContext)
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider')
  }
  return context
}

// Mock data for demonstration
const mockLeads = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah@techstartup.com',
    company: 'TechStartup Inc',
    source: 'linkedin',
    rawMessage: 'Hi! I saw your product and we need a CRM solution for our team of 15. Our budget is around $500/month and we need to implement something by next month. Can you share pricing?',
    score: 'hot',
    scoreSignals: {
      budget: true,
      timeline: true,
      decisionMaker: true,
      urgency: true,
      pricingEngagement: true
    },
    status: 'new',
    nextFollowUpDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    lastContactedAt: null
  },
  {
    id: '2',
    firstName: 'Mike',
    lastName: 'Johnson',
    email: 'mike@designagency.co',
    company: 'Design Agency Co',
    source: 'email',
    rawMessage: 'Interested in learning more about your CRM. We are a small design agency.',
    score: 'warm',
    scoreSignals: {
      budget: false,
      timeline: false,
      decisionMaker: false,
      urgency: false,
      pricingEngagement: false
    },
    status: 'contacted',
    nextFollowUpDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    lastContactedAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
  },
  {
    id: '3',
    firstName: 'Emma',
    lastName: 'Davis',
    email: 'emma@consultancy.biz',
    company: 'Davis Consultancy',
    source: 'form',
    rawMessage: 'Downloaded your whitepaper. Nice work!',
    score: 'cold',
    scoreSignals: {
      budget: false,
      timeline: false,
      decisionMaker: false,
      urgency: false,
      pricingEngagement: false
    },
    status: 'new',
    nextFollowUpDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    lastContactedAt: null
  },
  {
    id: '4',
    firstName: 'Alex',
    lastName: 'Rodriguez',
    email: 'alex@ecommerce.store',
    company: 'ECommerce Store',
    source: 'linkedin',
    rawMessage: 'We are looking for a CRM solution that can handle our sales process. What are your pricing options?',
    score: 'warm',
    scoreSignals: {
      budget: false,
      timeline: false,
      decisionMaker: true,
      urgency: false,
      pricingEngagement: true
    },
    status: 'in_discussion',
    nextFollowUpDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    lastContactedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
]

const mockTemplates = [
  {
    id: '1',
    name: 'Initial Response',
    type: 'intro',
    subject: 'Thanks for your interest in LeadFlame!',
    body: `Hi {{firstName}},

Thanks for reaching out about LeadFlame! I see you're from {{company}} and are looking for a CRM solution.

I'd love to show you how LeadFlame can help streamline your sales process. Would you be available for a quick 15-minute demo this week?

Best regards,
Your Name`
  },
  {
    id: '2',
    name: 'Follow-up Warm Lead',
    type: 'followup',
    subject: 'Quick follow-up on LeadFlame demo',
    body: `Hi {{firstName}},

Just wanted to circle back on your interest in LeadFlame for {{company}}. 

I know you mentioned {{painPoint}} - our platform is specifically designed to solve that exact challenge for teams like yours.

Would you like to see a quick demo of how it works?

Best,
Your Name`
  },
  {
    id: '3',
    name: 'Pricing Information',
    type: 'pricing',
    subject: 'LeadFlame pricing for {{company}}',
    body: `Hi {{firstName}},

Here's the pricing information you requested for LeadFlame:

• Starter: $19/month (up to 100 leads)
• Pro: $49/month (up to 500 leads)  
• Growth: $99/month (unlimited leads + API)

Based on your needs at {{company}}, I'd recommend starting with our Pro plan. 

Happy to discuss which option works best for your team!

Best,
Your Name`
  }
]

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState(mockLeads)
  const [templates, setTemplates] = useState(mockTemplates)
  const [user, setUser] = useState({
    name: 'John Founder',
    email: 'john@example.com',
    company: 'Your Startup',
    subscriptionTier: 'pro',
    leadLimit: 500
  })

  const updateLeadStatus = (leadId, newStatus) => {
    setLeads(prev => prev.map(lead => 
      lead.id === leadId 
        ? { ...lead, status: newStatus, lastContactedAt: new Date() }
        : lead
    ))
  }

  const addInteraction = (leadId, interaction) => {
    // In a real app, this would save to database
    console.log('Adding interaction:', leadId, interaction)
    updateLeadStatus(leadId, 'contacted')
  }

  const getLeadsByStatus = (status) => {
    return leads.filter(lead => lead.status === status)
  }

  const getHotLeads = () => {
    return leads.filter(lead => lead.score === 'hot')
  }

  const getOverdueFollowUps = () => {
    const now = new Date()
    return leads.filter(lead => 
      lead.nextFollowUpDate && 
      new Date(lead.nextFollowUpDate) <= now && 
      lead.status !== 'won' && 
      lead.status !== 'lost'
    )
  }

  const getRevenueForecast = () => {
    const avgDealSize = 250 // Default from specs
    const hotLeads = getHotLeads().length
    const warmLeads = leads.filter(lead => lead.score === 'warm').length
    
    // Hot leads have 70% close rate, warm leads 30%
    const projectedRevenue = (hotLeads * 0.7 + warmLeads * 0.3) * avgDealSize
    return Math.round(projectedRevenue)
  }

  const value = {
    leads,
    setLeads,
    templates,
    setTemplates,
    user,
    setUser,
    updateLeadStatus,
    addInteraction,
    getLeadsByStatus,
    getHotLeads,
    getOverdueFollowUps,
    getRevenueForecast
  }

  return (
    <LeadContext.Provider value={value}>
      {children}
    </LeadContext.Provider>
  )
}