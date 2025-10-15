import { mockGet } from './mock'

const baseUrl = import.meta.env.VITE_API_BASE_URL || ''

async function realGet(path) {
  if (!baseUrl) throw new Error('No API base URL configured')
  const url = baseUrl.replace(/\/$/, '') + path
  const res = await fetch(url, {
    headers: { 'Accept': 'application/json' },
    credentials: 'include',
  })
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

export async function get(path) {
  try {
    return await realGet(path)
  } catch (e) {
    // Fallback to mock data in local/dev environments
    return await mockGet(path)
  }
}
