import type { SectionProps } from '../types'

export default function Navbar({ data, accent }: SectionProps) {
  return (
    <header className="border-b border-[#E5E4DD] bg-white sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#top" className="text-[16px] font-semibold tracking-tight text-[#1C1917]">
          {data.profile.fullName || 'Portfolio'}
        </a>

        <nav className="hidden md:flex items-center gap-6 text-[13px] text-[#78716C]">
          {data.skills.length > 0 && <a href="#skills" className="hover:text-[#1C1917] transition-colors">Skills</a>}
          {data.projects.length > 0 && <a href="#projects" className="hover:text-[#1C1917] transition-colors">Projects</a>}
          {data.experience.length > 0 && <a href="#experience" className="hover:text-[#1C1917] transition-colors">Experience</a>}
          <a href="#contact" className="hover:text-[#1C1917] transition-colors">Contact</a>
        </nav>

        {data.profile.email && (
          <a
            href={`mailto:${data.profile.email}`}
            className="text-[13px] font-medium px-4 py-2 rounded-[8px] text-white hover:opacity-90 transition-opacity"
            style={{ backgroundColor: accent }}
          >
            Get in touch
          </a>
        )}
      </div>
    </header>
  )
}