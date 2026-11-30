import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { text, fonts } from '../../styles/theme'
import Input from '../../ui/Input'
import Button from '../../ui/Button'

// ─── Icons ───
const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

const LockIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
)

const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  ) : (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  )

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
)

export default function Login() {
  const { adminLogin } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({})
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  function validate(): boolean {
    const errs: { email?: string; password?: string } = {}
    if (!email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = 'Please enter a valid email address'
    if (!password) errs.password = 'Password is required'
    else if (password.length < 8) errs.password = 'Password must be at least 8 characters'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setFieldErrors({})
    if (!validate()) return

    setLoading(true)
    try {
      await adminLogin(email, password)
      navigate('/admin/dashboard')
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
          err.message ||
          'Login failed. Please check your credentials.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleGoogleLogin() {
    setGoogleLoading(true)
    setTimeout(() => {
      setGoogleLoading(false)
      setError('Google login is not configured yet. Please use email & password.')
    }, 800)
  }

  return (
    <div className="min-h-screen flex bg-[#F5F4EF]">
      {/* ───── LEFT: Branding (Ink Black) ───── */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#171816] text-[#F5F4EF] p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative subtle accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7C8066]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#F5F4EF] rounded-[6px] flex items-center justify-center">
            <span className="text-[#171816] font-semibold text-xl font-[Manrope,sans-serif]">P</span>
          </div>
          <span className="text-xl font-semibold font-[Manrope,sans-serif] tracking-tight">PortfolioHub</span>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#7C8066] mb-4">
            Admin Panel
          </p>
          <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight mb-5 font-[Manrope,sans-serif]">
            Manage your portfolio platform with confidence.
          </h2>
          <p className="text-[#D8D7CF] text-[16px] leading-relaxed">
            Oversee users, themes, and analytics — all from one powerful superadmin panel.
          </p>

          <div className="mt-10 space-y-3">
            {[
              'Full user management with suspension controls',
              'Beautiful portfolio themes out of the box',
              'Real-time platform analytics',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-6 h-6 bg-[#7C8066]/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3.5 h-3.5 text-[#7C8066]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-[#D8D7CF] text-[14px]">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-[13px] text-[#777870] font-[JetBrains_Mono,monospace]">
          © 2026 PortfolioHub
        </div>
      </div>

      {/* ───── RIGHT: Form ───── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 bg-[#171816] rounded-[6px] flex items-center justify-center">
              <span className="text-[#F5F4EF] font-semibold text-xl font-[Manrope,sans-serif]">P</span>
            </div>
            <span className="text-xl font-semibold text-[#171816] font-[Manrope,sans-serif] tracking-tight">
              PortfolioHub
            </span>
          </div>

          {/* Header */}
          <div className="mb-8">
            <p className="font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#7C8066] mb-3">
              Sign In
            </p>
            <h1 className="font-[Manrope,sans-serif] text-[32px] font-semibold leading-[1.1] tracking-tight text-[#171816]">
              Welcome back
            </h1>
            <p className="text-[15px] text-[#777870] mt-2">
              Sign in to your superadmin account
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div className="mb-6 flex items-start gap-3 bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-4 rounded-[6px] text-[14px]">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <Input
              id="email"
              name="email"
              type="email"
              label="Email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@portfoliohub.com"
              error={fieldErrors.email}
              leftIcon={<MailIcon />}
            />

            <Input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              error={fieldErrors.password}
              leftIcon={<LockIcon />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-[#777870] hover:text-[#171816]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon open={showPassword} />
                </button>
              }
            />

            <div className="flex items-center">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-[#7C8066] border-[#D8D7CF] rounded-[3px] focus:ring-[#7C8066]"
              />
              <label htmlFor="remember" className="ml-2 text-[14px] text-[#777870]">
                Remember me for 30 days
              </label>
            </div>

            <Button type="submit" loading={loading} className="w-full" size="lg">
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-[#D8D7CF]" />
            <span className="px-3 font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#999994] bg-[#F5F4EF]">
              or continue with
            </span>
            <div className="flex-1 border-t border-[#D8D7CF]" />
          </div>

          {/* Google */}
          <Button
            type="button"
            variant="secondary"
            onClick={handleGoogleLogin}
            loading={googleLoading}
            className="w-full"
            size="lg"
            leftIcon={!googleLoading ? <GoogleIcon /> : undefined}
          >
            Continue with Google
          </Button>

          {/* Footer */}
          <p className="mt-8 text-center text-[14px] text-[#777870]">
            Need help?{' '}
            <a href="#" className="text-[#7C8066] hover:text-[#171816] font-medium border-b border-transparent hover:border-[#171816] transition">
              Contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}