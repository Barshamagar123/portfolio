import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { colors, fonts, radius, spacing } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'

export default function SettingsPage() {
  const { logout, role } = useAuth()
  const navigate = useNavigate()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!currentPassword) {
      setError('Current password is required')
      return
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (newPassword === currentPassword) {
      setError('New password must be different from current')
      return
    }

    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Failed to change password')
        return
      }

      const data = await res.json()

      // Update token if backend returns new one
      if (data.token) {
        localStorage.setItem('token', data.token)
      }

      setSuccess('Password changed successfully')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch {
      setError('Failed to change password')
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    if (!confirm('Log out of your account?')) return
    logout()
    navigate('/login')
  }

  return (
    <div className={`${spacing.pagePadding} ${spacing.sectionPy} max-w-3xl mx-auto`}>
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-[#D8D7CF]">
        <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-2`}>
          Account
        </p>
        <h1 className={`${fonts.heading} text-[36px] lg:text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
          Settings
        </h1>
        <p className={`text-[15px] ${colors.textMuted} mt-2`}>
          Manage your account security and preferences
        </p>
      </div>

      {/* Account Info */}
      <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 lg:p-8 mb-6`}>
        <h2 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-4`}>
          Account
        </h2>
        <div className="space-y-3 text-[14px]">
          <div className="flex justify-between items-center py-2 border-b border-[#F5F4EF]">
            <span className={colors.textMuted}>Role</span>
            <span className={`${colors.text} font-medium`}>{role || 'USER'}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className={colors.textMuted}>Member since</span>
            <span className={`${colors.text} font-medium`}>
              {new Date().toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 lg:p-8 mb-6`}>
        <h2 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
          Change Password
        </h2>
        <p className={`text-[13px] ${colors.textMuted} mb-6`}>
          Update your password regularly for security
        </p>

        {error && (
          <div
            className={`mb-4 ${colors.dangerBg} border border-[#C84444]/30 ${colors.danger} p-3 ${radius.md} text-[14px]`}
          >
            {error}
          </div>
        )}

        {success && (
          <div
            className={`mb-4 ${colors.successBg} border border-[#27804B]/30 ${colors.success} p-3 ${radius.md} text-[14px]`}
          >
            {success}
          </div>
        )}

        <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              placeholder="Enter current password"
              className={inputStyles.base}
            />
          </div>

          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              placeholder="At least 8 characters"
              className={inputStyles.base}
            />
          </div>

          <div>
            <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Re-enter new password"
              className={inputStyles.base}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={buttonStyles.primary}
          >
            {loading ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      </div>

      {/* Session */}
      <div className={`bg-white ${radius.lg} border border-[#D8D7CF] p-6 lg:p-8`}>
        <h2 className={`${fonts.heading} text-[20px] font-semibold ${colors.text} mb-1`}>
          Session
        </h2>
        <p className={`text-[13px] ${colors.textMuted} mb-4`}>
          Log out of your account on this device
        </p>
        <button onClick={handleLogout} className={buttonStyles.danger}>
          Logout
        </button>
      </div>
    </div>
  )
}