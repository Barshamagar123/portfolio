import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface Props {
  allowedRole?: 'SUPERADMIN' | 'USER'
}

export default function ProtectedRoute({ allowedRole }: Props) {
  const { isAuthenticated, role, mustChangePassword, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div className="p-8 text-center text-[#777870]">Loading...</div>
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={allowedRole === 'SUPERADMIN' ? '/admin/login' : '/login'}
        replace
      />
    )
  }

  // Force password change before accessing dashboard
  if (mustChangePassword && location.pathname !== '/change-password') {
    return <Navigate to="/change-password" replace />
  }

  // Role check
  if (allowedRole && role !== allowedRole) {
    return (
      <Navigate
        to={role === 'SUPERADMIN' ? '/admin' : '/user/dashboard'}
        replace
      />
    )
  }

  return <Outlet />
}