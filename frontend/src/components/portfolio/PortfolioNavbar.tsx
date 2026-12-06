import { useEffect, useState } from 'react'
import type { PreviewData } from '../../api/userPreview'

interface Props {
  data: PreviewData
  variant?: 'light' | 'dark'   // matches theme background
  accent?: string
}

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function PortfolioNavbar({
  data,
  variant = 'light',
  accent = '#7C8066',
}: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isDark = variant === 'dark'
  const bg = isDark ? 'bg-[#171816]' : 'bg-[#F5F4EF]'
  const text = isDark ? 'text-[#F5F4EF]' : 'text-[#171816]'
  const textMuted = isDark ? 'text-[#D8D7CF]' : 'text-[#777870]'
  const border = isDark ? 'border-[#333530]' : 'border-[#D8D7CF]'

  const firstName = data.profile.fullName?.split(' ')[0] || 'Portfolio'

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 ${bg} ${text} ${border} transition-all duration-300 ${
          scrolled ? 'border-b shadow-sm' : 'border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="text-[15px] font-semibold tracking-tight"
          >
            {firstName}
            <span style={{ color: accent }}>.</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[14px] ${textMuted} hover:${text.replace(
                  'text-',
                  'text-'
                )} transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Download CV button */}
          <div className="hidden md:block">
            {data.profile.resumeUrl ? (
              <a
                href={data.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                  isDark
                    ? 'bg-[#F5F4EF] text-[#171816] hover:bg-white'
                    : 'bg-[#171816] text-[#F5F4EF] hover:bg-[#333530]'
                }`}
              >
                Download CV
                <span className="transition-transform group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            ) : (
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium ${
                  isDark
                    ? 'bg-[#F5F4EF] text-[#171816]'
                    : 'bg-[#171816] text-[#F5F4EF]'
                }`}
              >
                Let's talk
              </a>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden w-10 h-10 flex items-center justify-center`}
            aria-label="Toggle menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className={`md:hidden ${bg} border-t ${border} px-6 py-4 space-y-1`}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded ${textMuted} hover:${text}`}
              >
                {link.label}
              </a>
            ))}
            {data.profile.resumeUrl && (
              <a
                href={data.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded text-center font-medium mt-2 ${
                  isDark
                    ? 'bg-[#F5F4EF] text-[#171816]'
                    : 'bg-[#171816] text-[#F5F4EF]'
                }`}
              >
                Download CV ↓
              </a>
            )}
          </div>
        )}
      </nav>

      {/* Spacer to prevent content jump under fixed navbar */}
      <div className="h-[72px]" />
    </>
  )
}