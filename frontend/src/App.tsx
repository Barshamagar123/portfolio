import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import ToastProvider from './components/common/ToastProvider'

import AdminLayout from './components/admin/AdminLayout'
import UserLayout from './components/user/UserLayout'

import Login from './pages/login/Login'
import Dashboard from './pages/admin/Dashboard'
import UsersList from './pages/admin/UsersList'
import UserDetail from './pages/admin/UserDetail'
import Themes from './pages/admin/Themes'

import UserLogin from './pages/login/UserLogin'
import ChangePassword from './pages/login/ChangePassword'

import UserDashboard from './pages/user/Dashboard'
import ProfileSetup from './pages/user/ProfileSetup'
import ProfileDetails from './pages/user/ProfileDetails'
import SkillsPage from './pages/user/SkillsPage'
import Services from './pages/user/Services'
import ProjectsPage from './pages/user/ProjectsPage'
import ExperiencePage from './pages/user/ExperiencePage'
import EducationPage from './pages/user/EducationPage'
import SocialLinksPage from './pages/user/SocialLinksPage'
import AppearancePage from './pages/user/AppearancePage'

import PublicPortfolio from './pages/PublicPortfolio'
import ProjectDetailPage from './pages/ProjectDetailPage'
import SettingsPage from './pages/user/SettingsPage'
import PreviewPage from './pages/user/PreviewPage'
import InquiriesPage from './pages/user/InquiriesPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ToastProvider />

        <Routes>
          {/* ─── Public authentication pages ─── */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/change-password" element={<ChangePassword />} />

          {/* ─── Protected admin area ─── */}
          <Route element={<ProtectedRoute allowedRole="SUPERADMIN" />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Dashboard />} />
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/users" element={<UsersList />} />
              <Route path="/admin/users/:id" element={<UserDetail />} />
              <Route path="/admin/themes" element={<Themes />} />
            </Route>
          </Route>

          {/* ─── Protected user area ─── */}
          <Route element={<ProtectedRoute allowedRole="USER" />}>
            <Route element={<UserLayout />}>
              <Route path="/user/profile/setup" element={<ProfileSetup />} />
              <Route path="/user/profile/details" element={<ProfileDetails />} />
              <Route path="/user/dashboard" element={<UserDashboard />} />
              <Route path="/user/skills" element={<SkillsPage />} />
              <Route path="/user/services" element={<Services />} />
              <Route path="/user/projects" element={<ProjectsPage />} />
              <Route path="/user/experiences" element={<ExperiencePage />} />
              <Route path="/user/educations" element={<EducationPage />} />
              <Route path="/user/socials" element={<SocialLinksPage />} />
              <Route path="/user/appearance" element={<AppearancePage />} />
              <Route path="/user/preview" element={<PreviewPage />} />
              <Route path="/user/inquiry" element={<InquiriesPage/>} />
              <Route path="/user/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          {/* ─── PUBLIC portfolio pages (no auth) ─── */}
          <Route path="/:username/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/:username" element={<PublicPortfolio />} />

          {/* ─── Fallback routes ─── */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}