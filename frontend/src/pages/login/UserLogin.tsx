
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

import {
  MailIcon,
  LockIcon,
  EyeIcon,
  GoogleIcon,
  GitHubIcon,
} from '../../ui/Icons'

import Button from '../../ui/Button'
import Input from '../../ui/Input'
import { getProfile } from '../../api/profile'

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

  // USER LOGIN
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      // STEP 1: Authenticate student
      await userLogin(email, password)

      // STEP 2: Check whether password change is required
      const mustChangePassword =
        localStorage.getItem('mustChangePassword') === 'true'

      if (mustChangePassword) {
        navigate('/change-password', { replace: true })
        return
      }

      // STEP 3: Fetch the student's profile from the database
      let profile

      try {
        profile = await getProfile()
      } catch (profileError: any) {
        console.error('Profile fetching failed:', profileError)

        setError(
          profileError.response?.data?.error ||
          'Unable to verify your profile. Please try again.'
        )
        return
      }

      console.log('Logged-in student profile:', profile)
      console.log('Profile completed:', profile.isProfileComplete)

      // STEP 4: Redirect based on actual database status
      if (profile.isProfileComplete === true) {
        navigate('/user/dashboard', { replace: true })
      } else {
        navigate('/user/profile/setup', { replace: true })
      }

    } catch (err: any) {
      console.error('User login failed:', err)

      setError(
        err.response?.data?.error ||
        'Invalid email or password. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // GOOGLE LOGIN
  async function handleGoogleLogin() {
    setGoogleLoading(true)

    setTimeout(() => {
      setGoogleLoading(false)
      setError(
        'Google login is not configured yet. Please use email & password.'
      )
    }, 800)
  }

  return (
    <div className="min-h-screen flex bg-[#F5F4EF]">

      {/* LEFT: Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#171816] text-[#F5F4EF] relative overflow-hidden">

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7C8066]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />

        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#333530]/40 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[6px] bg-[#F5F4EF] flex items-center justify-center">
              <span className="text-[#171816] font-semibold text-xl font-[Manrope,sans-serif]">
                P
              </span>
            </div>

            <span className="text-xl font-semibold tracking-tight font-[Manrope,sans-serif]">
              PortfolioHub
            </span>
          </div>

          {/* Content */}
          <div className="max-w-md">

            <p className="font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#7C8066] mb-4">
              Portfolio Builder
            </p>

            <h2 className="text-[42px] font-semibold leading-[1.1] tracking-tight mb-5 font-[Manrope,sans-serif]">
              Build your portfolio.
              <br />
              <span className="text-[#7C8066]">
                Tell your story.
              </span>
            </h2>

            <p className="text-[#D8D7CF] text-[16px] mb-10 leading-relaxed">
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
                  <div className="w-9 h-9 rounded-[6px] bg-[#7C8066]/20 flex items-center justify-center text-base flex-shrink-0">
                    {f.icon}
                  </div>

                  <span className="text-[#D8D7CF] text-[14px]">
                    {f.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[13px] text-[#777870] font-[JetBrains_Mono,monospace]">
            <span>© 2026 PortfolioHub</span>

            <div className="flex gap-4">
              <a href="#" className="hover:text-[#F5F4EF] transition">
                Privacy
              </a>

              <a href="#" className="hover:text-[#F5F4EF] transition">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-10">

            <div className="w-11 h-11 rounded-[6px] bg-[#171816] flex items-center justify-center">
              <span className="text-[#F5F4EF] font-semibold text-xl font-[Manrope,sans-serif]">
                P
              </span>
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
              Welcome back — let's get you in.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-start gap-3 bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3.5 rounded-[6px] text-[14px]">

              <svg
                className="w-5 h-5 flex-shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>

              <span>{error}</span>
            </div>
          )}

          {/* Social Login */}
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
              <div className="w-full border-t border-[#D8D7CF]" />
            </div>

            <div className="relative flex justify-center text-[11px]">
              <span className="bg-[#F5F4EF] px-3 text-[#999994] uppercase tracking-wider font-[JetBrains_Mono,monospace]">
                or with email
              </span>
            </div>
          </div>

          {/* Login Form */}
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
                  className="text-[#777870] hover:text-[#171816] transition"
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  <EyeIcon open={showPassword} />
                </button>
              }
            />

            {/* Remember Me */}
            <div className="flex items-center justify-between">

              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded-[3px] border-[#D8D7CF] text-[#7C8066] focus:ring-[#7C8066]"
                />

                <label
                  htmlFor="remember"
                  className="ml-2 text-[14px] text-[#777870]"
                >
                  Remember me for 30 days
                </label>
              </div>

              <button
                type="button"
                onClick={() => alert('Contact your admin to reset your password.')}
                className="text-[13px] text-[#7C8066] hover:text-[#171816] font-medium"
              >
                Forgot?
              </button>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              loading={loading}
              size="lg"
              className="w-full"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>

          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-[14px] text-[#777870]">
            Don't have an account?{' '}

            <a
              href="#"
              className="text-[#7C8066] hover:text-[#171816] font-medium border-b border-transparent hover:border-[#171816] transition"
            >
              Contact your admin
            </a>
          </p>

          <p className="mt-4 text-center text-[12px] text-[#999994]">
            By signing in, you agree to our{' '}

            <a href="#" className="hover:text-[#171816] underline">
              Terms
            </a>

            {' '}and{' '}

            <a href="#" className="hover:text-[#171816] underline">
              Privacy Policy
            </a>.
          </p>

        </div>
      </div>
    </div>
  )
}
