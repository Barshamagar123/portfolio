import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute() {
  const { isAuthenticated, role, loading } = useAuth()

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (role !== 'SUPERADMIN') {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}