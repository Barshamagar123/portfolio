import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

import { gradients, text } from '../../styles/theme'
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  GoogleIcon,
  GitHubIcon,
} from '../../ui/Icons'
import Button from '../../ui/Button'
import Input from '../../ui/Input'

export default function UserLogin() {
  const { userLogin } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await userLogin(email, password)
      const mustChange = localStorage.getItem('mustChangePassword') === 'true'
      navigate(mustChange ? '/change-password' : '/user/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed')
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
    <div className={`min-h-screen flex ${gradients.backdrop}`}>
      {/* ───── LEFT: Branding ───── */}
      <div className={`hidden lg:flex lg:w-1/2 ${gradients.auth} text-white relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-300/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-xl font-bold tracking-tight">PortfolioHub</span>
          </div>

          <div className="max-w-md">
            <h2 className="text-4xl font-bold leading-tight mb-5">
              Build your portfolio.
              <br />
              <span className="text-indigo-200">Tell your story.</span>
            </h2>
            <p className="text-indigo-100 text-lg mb-10 leading-relaxed">
              A modern portfolio platform for developers, designers, and creatives.
              Beautiful by default — no code required.
            </p>

            <div className="space-y-4">
              {[
                { icon: '✨', text: 'Stunning themes, instantly applied' },
                { icon: '🚀', text: 'Live in minutes, not days' },
                { icon: '📬', text: 'Get inquiries from future clients' },
              ].map((f) => (
                <div key={f.text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 backdrop-blur flex items-center justify-center text-base flex-shrink-0">
                    {f.icon}
                  </div>
                  <span className="text-indigo-50 text-sm">{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-indigo-200">
            <span>© 2026 PortfolioHub</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
            </div>
          </div>
        </div>
      </div>

      {/* ───── RIGHT: Form ───── */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="text-xl font-bold text-slate-900">PortfolioHub</span>
          </div>

          <div className="mb-8">
            <h1 className={text.h1}>Sign in</h1>
            <p className={`${text.muted} mt-2`}>Welcome back — let's get you in.</p>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-3 bg-rose-50 border border-rose-200 text-rose-700 p-3.5 rounded-xl text-sm">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Social auth */}
          <div className="space-y-3 mb-6">
            <Button
              type="button"
              variant="secondary"
              onClick={handleGoogleLogin}
              loading={googleLoading}
              leftIcon={!googleLoading ? <GoogleIcon /> : undefined}
              className="w-full"
            >
              Continue with Google
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => setError('GitHub login is not configured yet.')}
              leftIcon={<GitHubIcon />}
              className="w-full"
            >
              Continue with GitHub
            </Button>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-slate-400 uppercase tracking-wider font-medium">
                or with email
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              type="email"
              label="Email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              leftIcon={<MailIcon />}
            />

            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              leftIcon={<LockIcon />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-slate-400 hover:text-slate-600 transition"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon open={showPassword} />
                </button>
              }
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-slate-600">
                  Remember me for 30 days
                </label>
              </div>
              <button
                type="button"
                onClick={() => alert('Contact your admin to reset your password.')}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Forgot?
              </button>
            </div>

            <Button type="submit" loading={loading} size="lg" className="w-full">
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <a href="#" className="text-indigo-600 hover:text-indigo-700 font-medium">
              Contact your admin
            </a>
          </p>

          <p className="mt-4 text-center text-xs text-slate-400">
            By signing in, you agree to our{' '}
            <a href="#" className="hover:text-slate-600 underline">Terms</a> and{' '}
            <a href="#" className="hover:text-slate-600 underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  )
}