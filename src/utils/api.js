import { getToken, logout } from './auth'

export const API_URL = 'http://localhost:5000'

// Talk to the server. Sends the login token automatically and throws an Error
// whose message is the server's error text, so pages can show it.
export async function apiFetch(path, { method = 'GET', body, formData } = {}) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let payload
  if (formData) {
    payload = formData // the browser sets the right Content-Type for files
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  let res
  try {
    res = await fetch(API_URL + path, { method, headers, body: payload })
  } catch {
    throw new Error('Could not reach the server. Is the backend running?')
  }

  const data = await res.json().catch(() => null)
  if (!res.ok) {
    if (res.status === 401 && token) logout() // token expired or invalid: sign the user out
    throw new Error(data?.error || 'Something went wrong')
  }
  return data
}

// Photos can be a full web link or a file saved on our server (/uploads/...)
export const fileUrl = (path) => {
  if (!path) return ''
  return /^https?:\/\//i.test(path) ? path : `${API_URL}/${path.replace(/^\/+/, '')}`
}