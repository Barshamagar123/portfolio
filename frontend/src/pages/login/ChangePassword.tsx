
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { changePassword } from '../../api/auth'

import { colors, text, spacing, radius } from '../../styles/theme'
import {
  buttonStyles,
  inputStyles,
  cardStyles,
} from '../../styles/components'

export default function ChangePassword() {
  const navigate = useNavigate()

  const {
    isAuthenticated,
    mustChangePassword,
    setTokenAndRole,
    role,
  } = useAuth()

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showNew, setShowNew] = useState(false)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true })
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (!mustChangePassword && isAuthenticated) {
      navigate(
        role === 'SUPERADMIN' ? '/admin' : '/user/dashboard',
        { replace: true }
      )
    }
  }, [mustChangePassword, isAuthenticated, role, navigate])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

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
      const data = await changePassword(currentPassword, newPassword)

      setTokenAndRole(data.token, role || 'USER', false)

      navigate('/user/dashboard', { replace: true })
    } catch (err: any) {
      setError(
        err.response?.data?.error || 'Failed to change password'
      )
    } finally {
      setLoading(false)
    }
  }

  const labelClass = `${text.label} block mb-2`
  const fieldClass = `${inputStyles.base} ${radius.md} ${
    inputStyles.base.includes('') ? '' : ''
  }`

  return (
    <main
      className={`${colors.bg} min-h-screen ${spacing.pagePadding} flex items-center justify-center py-12`}
    >
      <div className="w-full max-w-[460px]">

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-[#171816] text-[#F5F4EF] rounded-lg mb-4">
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.7}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>

          <p className={text.metaMono}>
            ACCOUNT SECURITY
          </p>

          <h1 className={`${text.h2} mt-3`}>
            Change your password
          </h1>

          <p className={`${text.muted} mt-2`}>
            Secure your account before continuing.
          </p>
        </div>

        {/* Form Card */}
        <div className={`${cardStyles.base} ${cardStyles.paddingLg} shadow-[0_4px_20px_rgba(23,24,22,0.04)]`}>

          {/* Notice */}
          <div className="flex gap-3 p-4 rounded-lg bg-[#F5F4EF] border border-[#D8D7CF] mb-6">
            <svg
              className="w-5 h-5 text-[#7C8066] shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3m0 4h.01M10.3 3.9l-8 14A2 2 0 004 21h16a2 2 0 001.7-3.1l-8-14a2 2 0 00-3.4 0z"
              />
            </svg>

            <p className="text-[13px] leading-relaxed text-[#777870]">
              You're using a temporary password provided by your administrator.
              Please create a new password to secure your account.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-5 p-3 rounded-md bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] text-sm"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Current Password */}
            <div>
              <label className={labelClass}>
                Current password
              </label>

              <input
                type="password"
                required
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter temporary password"
                className={fieldClass}
              />
            </div>

            {/* New Password */}
            <div>
              <label className={labelClass}>
                New password
              </label>

              <div className="relative">
                <input
                  type={showNew ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className={`${inputStyles.base} pr-16`}
                />

                <button
                  type="button"
                  onClick={() => setShowNew((v) => !v)}
                  aria-label={showNew ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-3 text-[#777870] hover:text-[#171816] text-xs font-medium"
                >
                  {showNew ? 'Hide' : 'Show'}
                </button>
              </div>

              <p className={`${text.subtle} mt-2`}>
                Use at least 8 characters.
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className={labelClass}>
                Confirm new password
              </label>

              <input
                type={showNew ? 'text' : 'password'}
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your new password"
                className={inputStyles.base}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`${buttonStyles.primary} w-full py-3.5 mt-2`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Updating password...
                </span>
              ) : (
                <>
                  Set new password
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className={`${text.subtle} text-center mt-6`}>
          Your account security matters. Keep your password private.
        </p>

      </div>
    </main>
  )
}
