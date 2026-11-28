import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'


import api from '../api/axios'

interface AuthContextType {
  role: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // On mount — restore auth from localStorage
  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedRole = localStorage.getItem('role')
    if (token && savedRole) {
      setRole(savedRole)
    }
    setLoading(false)
  }, [])

  async function login(email: string, password: string) {
    const { data } = await api.post('/api/superadmin/login', { email, password })
    localStorage.setItem('token', data.token)
    localStorage.setItem('role', data.role)
    setRole(data.role)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    setRole(null)
  }

  return (
    <AuthContext.Provider
      value={{ role, isAuthenticated: !!role, login, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}