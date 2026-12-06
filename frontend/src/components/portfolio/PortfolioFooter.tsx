import type { PreviewData } from '../../api/userPreview'

interface Props {
  data: PreviewData
  variant?: 'light' | 'dark'
  accent?: string
}

const QUICK_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
]

export default function PortfolioFooter({
  data,
  variant = 'light',
  accent = '#7C8066',
}: Props) {
  const isDark = variant === 'dark'
  const bg = isDark ? 'bg-[#171816]' : 'bg-[#F5F4EF]'
  const text = isDark ? 'text-[#F5F4EF]' : 'text-[#171816]'
  const textMuted = isDark ? 'text-[#D8D7CF]' : 'text-[#777870]'
  const textSubtle = isDark ? 'text-[#777870]' : 'text-[#999994]'
  const border = isDark ? 'border-[#333530]' : 'border-[#D8D7CF]'

  const firstName = data.profile.fullName?.split(' ')[0] || 'Portfolio'
  const year = new Date().getFullYear()

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={`${bg} ${text} border-t ${border}`}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        {/* Top section: 3-column editorial layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 mb-12">
          {/* Left — Brand */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="inline-block text-[28px] lg:text-[36px] font-semibold tracking-[-0.02em] mb-3"
            >
              {firstName}
              <span style={{ color: accent }}>.</span>
            </a>
            <p className={`text-[15px] ${textMuted} max-w-md leading-relaxed`}>
              {data.profile.bio?.slice(0, 120) ||
                'Building thoughtful digital products with care.'}
              {data.profile.bio && data.profile.bio.length > 120 ? '…' : ''}
            </p>

            {data.profile.location && (
              <p className={`${textSubtle} text-[13px] mt-4 font-mono`}>
                📍 {data.profile.location}
              </p>
            )}
          </div>

          {/* Middle — Quick nav */}
          <div className="md:col-span-3">
            <p
              className={`${textSubtle} text-[11px] uppercase tracking-[0.2em] font-mono mb-4`}
            >
              Navigate
            </p>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-[14px] ${textMuted} hover:${text.replace(
                      'text-',
                      'text-'
                    )} transition-colors`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Contact + socials */}
          <div className="md:col-span-4">
            <p
              className={`${textSubtle} text-[11px] uppercase tracking-[0.2em] font-mono mb-4`}
            >
              Get in touch
            </p>

            {data.profile.email && (
              <a
                href={`mailto:${data.profile.email}`}
                className={`block text-[15px] ${text} hover:underline mb-4 break-all`}
              >
                {data.profile.email}
              </a>
            )}

            {data.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.socialLinks.map((l) => (
                  <a
                    key={l.id}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-medium border ${border} ${textMuted} hover:${
                      isDark ? 'bg-[#333530]' : 'bg-white'
                    } transition-colors`}
                  >
                    {l.label || l.platform}
                    <span className="text-[10px]">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className={`border-t ${border} pt-6 flex flex-col sm:flex-row items-center justify-between gap-4`}>
          {/* Copyright */}
          <p className={`${textSubtle} text-[12px] font-mono`}>
            © {year} {data.profile.fullName || 'Portfolio'} · All rights reserved
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className={`group inline-flex items-center gap-2 text-[12px] font-mono ${textMuted} hover:${text.replace(
              'text-',
              'text-'
            )} transition-colors uppercase tracking-wider`}
          >
            Back to top
            <span className="transition-transform group-hover:-translate-y-0.5">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}