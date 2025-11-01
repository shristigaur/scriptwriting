// API service for backend communication
const API_URL = 'http://localhost:5000/api'

// Helper to get auth token from localStorage
const getToken = () => localStorage.getItem('scriptorium.token')

// Helper to set auth headers
const authHeaders = () => {
  const token = getToken()
  return token ? { 'Authorization': `Bearer ${token}` } : {}
}

export const api = {
  // Auth endpoints
  async register(username, email, password) {
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      })
      const data = await res.json()
      
      if (!res.ok) {
        return { error: data.error || data.msg || 'Registration failed' }
      }
      
      if (data.token && data.user) {
        localStorage.setItem('scriptorium.token', data.token)
        localStorage.setItem('scriptorium.user', JSON.stringify(data.user))
      }
      return data
    } catch (err) {
      console.error('Register error:', err)
      return { error: 'Failed to connect to server. Please make sure the backend is running.' }
    }
  },

  async login(email, password) {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      
      if (!res.ok) {
        return { error: data.error || data.msg || 'Login failed' }
      }
      
      if (data.token && data.user) {
        localStorage.setItem('scriptorium.token', data.token)
        localStorage.setItem('scriptorium.user', JSON.stringify(data.user))
      }
      return data
    } catch (err) {
      console.error('Login error:', err)
      return { error: 'Failed to connect to server. Please make sure the backend is running.' }
    }
  },

  logout() {
    localStorage.removeItem('scriptorium.token')
    localStorage.removeItem('scriptorium.user')
  },

  getUser() {
    const user = localStorage.getItem('scriptorium.user')
    return user ? JSON.parse(user) : null
  },

  isAuthenticated() {
    return !!getToken()
  },

  // Practice endpoints
  async submitPractice(letter, caseMode, svgData, score) {
    try {
      const res = await fetch(`${API_URL}/practice/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders()
        },
        body: JSON.stringify({
          letter,
          caseMode,
          svg: svgData,
          score
        })
      })
      const data = await res.json()
      if (!res.ok) {
        return { error: data.error || 'Failed to submit practice' }
      }
      return data
    } catch (err) {
      console.error('Submit practice error:', err)
      return { error: 'Failed to connect to server' }
    }
  },

  async getPracticeHistory(filters = {}) {
    try {
      const params = new URLSearchParams(filters)
      const res = await fetch(`${API_URL}/practice/history?${params}`, {
        headers: authHeaders()
      })
      const data = await res.json()
      if (!res.ok) {
        return { error: data.error || 'Failed to fetch history' }
      }
      return data
    } catch (err) {
      console.error('Get history error:', err)
      return { error: 'Failed to connect to server' }
    }
  },

  async getStats() {
    try {
      const res = await fetch(`${API_URL}/practice/stats`, {
        headers: authHeaders()
      })
      const data = await res.json()
      if (!res.ok) {
        return { error: data.error || 'Failed to fetch stats' }
      }
      return data
    } catch (err) {
      console.error('Get stats error:', err)
      return { error: 'Failed to connect to server' }
    }
  }
}
