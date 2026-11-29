import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'

import Login from './pages/login/Login'
import Dashboard from './pages/admin/Dashboard'
import UsersList from './pages/admin/UsersList'
import UserDetail from './pages/admin/UserDetail'
import Themes from './pages/admin/Themes'
import UserLogin from './pages/login/UserLogin'
import ChangePassword from './pages/login/ChangePassword'


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin/login" element={<Login />} />
          <Route path='/login' element={<UserLogin />} />
          <Route path='/change-password' element={<ChangePassword />} />
       {/* Protected admin area */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
           
<Route path='/admin/dashboard' element={<Dashboard />} />
 <Route path="/admin/users" element={<UsersList />} />
              <Route path="/admin/users/:id" element={<UserDetail />} />
              <Route path="/admin/themes" element={<Themes />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}