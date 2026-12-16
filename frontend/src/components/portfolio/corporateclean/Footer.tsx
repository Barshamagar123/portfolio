import type { SectionProps } from '../types'

export default function Footer({ data }: SectionProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-white py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[#A8A29E]">
          <span>© {year} {data.profile.fullName || 'Portfolio'}</span>

          <div className="flex flex-wrap items-center gap-4">
            {data.socialLinks?.map((l: any) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1917] transition-colors"
              >
                {l.label || l.platform} ↗
              </a>
            ))}
          </div>

          <span>Made with PortfolioHub</span>
        </div>
      </div>
    </footer>
  )
}