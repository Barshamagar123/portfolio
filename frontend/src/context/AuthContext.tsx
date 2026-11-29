import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { adminLogin as apiAdminLogin, userLogin as apiUserLogin } from '../api/auth'

interface AuthContextType {
  role: string | null
  isAuthenticated: boolean
  mustChangePassword: boolean
  adminLogin: (email: string, password: string) => Promise<void>
  userLogin: (email: string, password: string) => Promise<void>
  setTokenAndRole: (token: string, role: string, mustChangePassword: boolean) => void
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<string | null>(null)
  const [mustChangePassword, setMustChangePassword] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedRole = localStorage.getItem('role')
    const mcp = localStorage.getItem('mustChangePassword') === 'true'
    if (token && savedRole) {
      setRole(savedRole)
      setMustChangePassword(mcp)
    }
    setLoading(false)
  }, [])

  function storeAuth(token: string, newRole: string, mcp: boolean) {
    localStorage.setItem('token', token)
    localStorage.setItem('role', newRole)
    localStorage.setItem('mustChangePassword', String(mcp))
    setRole(newRole)
    setMustChangePassword(mcp)
  }

  async function adminLogin(email: string, password: string) {
    const data = await apiAdminLogin(email, password)
    storeAuth(data.token, data.role, data.mustChangePassword)
  }

  async function userLogin(email: string, password: string) {
    const data = await apiUserLogin(email, password)
    storeAuth(data.token, data.role, data.mustChangePassword)
  }

  function setTokenAndRole(token: string, newRole: string, mcp: boolean) {
    storeAuth(token, newRole, mcp)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('mustChangePassword')
    setRole(null)
    setMustChangePassword(false)
  }

  return (
    <AuthContext.Provider
      value={{
        role,
        isAuthenticated: !!role,
        mustChangePassword,
        adminLogin,
        userLogin,
        setTokenAndRole,
        logout,
        loading,
      }}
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