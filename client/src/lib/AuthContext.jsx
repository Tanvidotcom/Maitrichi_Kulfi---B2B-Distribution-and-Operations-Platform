import { createContext, useContext, useEffect, useState } from 'react'
import { api } from './api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api('/auth/me')
      .then(r => setUser(r.user))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const login = async (phone, password) => {
    const r = await api('/auth/login', { method: 'POST', body: JSON.stringify({ phone, password }) })
    setUser(r.user)
    return r.user
  }
  const logout = async () => {
    await api('/auth/logout', { method: 'POST' })
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, setUser, loading, login, logout }}>{children}</AuthContext.Provider>
}
