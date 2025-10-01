import { supabase } from './supabase'

// Users
export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Leads
export async function createLead(leadData) {
  const user = await getCurrentUser()
  const { data, error } = await supabase
    .from('leads')
    .insert([{ ...leadData, user_id: user.id }])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function getLeads(filters = {}) {
  const user = await getCurrentUser()
  let query = supabase
    .from('leads')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
  
  if (filters.status) {
    query = query.eq('status', filters.status)
  }
  if (filters.score) {
    query = query.eq('score', filters.score)
  }
  
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function updateLead(id, updates) {
  const { data, error } = await supabase
    .from('leads')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function deleteLead(id) {
  const { error } = await supabase
    .from('leads')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// Templates
export async function getTemplates() {
  const user = await getCurrentUser()
  const { data, error } = await supabase
    .from('templates')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export async function createTemplate(templateData) {
  const user = await getCurrentUser()
  const { data, error } = await supabase
    .from('templates')
    .insert([{ ...templateData, user_id: user.id }])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function updateTemplate(id, updates) {
  const { data, error } = await supabase
    .from('templates')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  
  if (error) throw error
  return data
}

// Interactions
export async function createInteraction(interactionData) {
  const { data, error } = await supabase
    .from('interactions')
    .insert([interactionData])
    .select()
    .single()
  
  if (error) throw error
  return data
}

export async function getInteractions(leadId) {
  const { data, error } = await supabase
    .from('interactions')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}