import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function scoreLeadMessage(message, leadData = {}) {
  try {
    const prompt = `Analyze this lead message for buy signals. Extract and return JSON with these boolean fields:
    - budget: mentions money, budget, pricing, cost
    - timeline: mentions deadlines, urgency, "need soon", specific dates
    - decisionMaker: indicates they can make decisions, mentions "I'm the", "I decide"
    - urgency: words like "urgent", "ASAP", "immediately", "need help"
    - pricingEngagement: asks about pricing, wants quote, ready to discuss costs

    Lead message: "${message}"
    Lead info: ${JSON.stringify(leadData)}

    Return only JSON: {"budget": boolean, "timeline": boolean, "decisionMaker": boolean, "urgency": boolean, "pricingEngagement": boolean}`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.1,
      max_tokens: 200
    })

    const content = response.choices[0].message.content.trim()
    const signals = JSON.parse(content)
    
    // Calculate score based on signals
    const signalCount = Object.values(signals).filter(Boolean).length
    let score = 'cold'
    if (signalCount >= 3) score = 'hot'
    else if (signalCount >= 1) score = 'warm'
    
    return { signals, score, signalCount }
  } catch (error) {
    console.error('Error scoring lead:', error)
    // Fallback to manual scoring
    const message_lower = message.toLowerCase()
    const signals = {
      budget: /\b(budget|price|cost|money|\$|payment|invoice)\b/.test(message_lower),
      timeline: /\b(urgent|asap|soon|deadline|today|tomorrow|this week)\b/.test(message_lower),
      decisionMaker: /\b(i'm the|i decide|i'm looking|my company|we need)\b/.test(message_lower),
      urgency: /\b(urgent|emergency|critical|asap|immediately)\b/.test(message_lower),
      pricingEngagement: /\b(quote|pricing|how much|what does it cost|rates)\b/.test(message_lower)
    }
    
    const signalCount = Object.values(signals).filter(Boolean).length
    let score = 'cold'
    if (signalCount >= 3) score = 'hot'
    else if (signalCount >= 1) score = 'warm'
    
    return { signals, score, signalCount }
  }
}

export async function generatePersonalizedMessage(template, leadData) {
  try {
    const prompt = `Personalize this template for the lead. Replace placeholders and make it feel natural:

    Template: "${template}"
    Lead data: ${JSON.stringify(leadData)}

    Return the personalized message without any additional commentary.`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 500
    })

    return response.choices[0].message.content.trim()
  } catch (error) {
    console.error('Error generating message:', error)
    // Fallback to simple template replacement
    let message = template
    if (leadData.firstName) {
      message = message.replace(/\{\{firstName\}\}/g, leadData.firstName)
    }
    if (leadData.company) {
      message = message.replace(/\{\{company\}\}/g, leadData.company)
    }
    return message
  }
}