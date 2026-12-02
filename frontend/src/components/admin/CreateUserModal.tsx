import { useState } from 'react'
import { createUser } from '../../api/users'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'

interface Props {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function CreateUserModal({ open, onClose, onSuccess }: Props) {
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    username: '',
    tempPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function resetAndClose() {
    setForm({ email: '', fullName: '', username: '', tempPassword: '' })
    setError('')
    setShowPassword(false)
    onClose()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (form.tempPassword.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }
    setLoading(true)
    try {
      await createUser(form)
      setForm({ email: '', fullName: '', username: '', tempPassword: '' })
      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to create user')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171816]/70 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className={`w-full max-w-2xl bg-white ${radius.xl} border border-[#D8D7CF] overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ink Black header */}
        <div className={`bg-[#171816] px-6 py-5 ${colors.textOnDark} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${radius.md} bg-[#7C8066]/20 flex items-center justify-center`}>
              <svg className="w-5 h-5 text-[#7C8066]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <div>
              <h2 className={`${fonts.heading} text-[18px] font-semibold`}>Create New User</h2>
              <p className={`${fonts.mono} text-[11px] uppercase tracking-wider text-[#7C8066]`}>
                Add a user & send credentials
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            className={`w-8 h-8 ${radius.sm} bg-[#333530] hover:bg-[#7C8066] flex items-center justify-center ${motion.fast}`}
            aria-label="Close"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          {error && (
            <div className={`flex items-start gap-3 bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Full Name + Email grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cu-fullName" className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
                Full Name <span className="text-[#C84444]">*</span>
              </label>
              <input
                id="cu-fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                placeholder="John Doe"
                className={inputStyles.base}
              />
            </div>

            <div>
              <label htmlFor="cu-email" className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
                Email <span className="text-[#C84444]">*</span>
              </label>
              <input
                id="cu-email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="user@example.com"
                className={inputStyles.base}
              />
            </div>
          </div>

          {/* Username */}
          <div>
            <label htmlFor="cu-username" className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
              Username <span className="text-[#C84444]">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#999994] text-[14px] pointer-events-none">
                @
              </span>
              <input
                id="cu-username"
                name="username"
                type="text"
                required
                value={form.username}
                onChange={(e) => update('username', e.target.value)}
                placeholder="john"
                className={`${inputStyles.base} pl-8`}
              />
            </div>
            <p className={`${fonts.mono} text-[11px] text-[#999994] mt-1.5`}>
              Used in their public portfolio URL
            </p>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="cu-password" className={`block ${fonts.body} text-[13px] font-medium text-[#171816] mb-2`}>
              Temporary Password <span className="text-[#C84444]">*</span>
            </label>
            <div className="relative">
              <input
                id="cu-password"
                name="tempPassword"
                type={showPassword ? 'text' : 'password'}
                required
                value={form.tempPassword}
                onChange={(e) => update('tempPassword', e.target.value)}
                placeholder="Min 8 characters"
                className={`${inputStyles.base} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-3 flex items-center text-[#999994] hover:text-[#171816] transition"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Info box — Warm neutral, not indigo */}
          <div className={`bg-[#F5F4EF] border border-[#D8D7CF] ${radius.md} p-3.5 flex items-start gap-3`}>
            <svg className="w-5 h-5 text-[#7C8066] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className={`text-[13px] text-[#777870] ${fonts.body} leading-relaxed`}>
              User receives credentials. They must set a new password on first login.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 ${buttonStyles.primary}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Creating...
                </>
              ) : (
                'Create User'
              )}
            </button>
            <button
              type="button"
              onClick={resetAndClose}
              disabled={loading}
              className={buttonStyles.secondary}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}