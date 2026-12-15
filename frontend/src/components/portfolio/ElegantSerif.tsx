import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function ElegantSerif({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#7C2D12'

  return (
    <div
      className="min-h-screen bg-[#FAF7F0] text-[#2A2419]"
      style={{ fontFamily: data.settings.font }}
    >
      {/* Header */}
      <header className="border-b border-[#2A2419]/10">
        <div className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between">
          <p className="text-[13px] tracking-[0.2em] uppercase font-medium">
            {data.profile.fullName || 'Your Name'}
          </p>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="text-[13px] italic border-b border-transparent hover:border-current transition"
            >
              Get in touch
            </a>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {data.profile.photoUrl && (
            <div className="w-32 h-32 mx-auto mb-12 rounded-full overflow-hidden border-4 border-[#FAF7F0] shadow-lg">
              <img
                src={data.profile.photoUrl}
                alt={data.profile.fullName || ''}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <p
            className="text-[12px] tracking-[0.3em] uppercase mb-6 italic"
            style={{ color: accent }}
          >
            {data.profile.location || 'Portfolio'}
          </p>

          <h1 className="text-[clamp(40px,7vw,80px)] font-normal leading-[1.1] tracking-[-0.02em] italic">
            {data.profile.fullName || 'Your Name'}
          </h1>

          {data.profile.bio && (
            <p className="text-[18px] text-[#4A4132] mt-10 leading-[1.8] max-w-2xl mx-auto">
              {data.profile.bio}
            </p>
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="flex items-center justify-center">
        <div className="h-px w-24" style={{ backgroundColor: accent }} />
        <span className="mx-4 text-[20px]" style={{ color: accent }}>❦</span>
        <div className="h-px w-24" style={{ backgroundColor: accent }} />
      </div>

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-[14px] tracking-[0.3em] uppercase text-center mb-12" style={{ color: accent }}>
            Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 max-w-3xl mx-auto">
            {data.skills.map((s) => (
              <div key={s.id} className="text-center">
                <p className="text-[18px] italic">{s.name}</p>
                {s.level && (
                  <p className="text-[12px] text-[#8A7F66] mt-0.5 tracking-wider">
                    {s.level}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 py-20">
          <h2 className="text-[14px] tracking-[0.3em] uppercase text-center mb-16" style={{ color: accent }}>
            Selected Work
          </h2>
          <div className="space-y-20">
            {data.projects.map((p) => (
              <a
                key={p.id}
                href={getProjectHref(data, p)}
                target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                className="group block text-center"
              >
                {p.imageUrl && (
                  <div className="aspect-4/3 max-w-2xl mx-auto overflow-hidden bg-[#E8DFCB] mb-8">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                {p.category && (
                  <p
                    className="text-[11px] tracking-[0.25em] uppercase mb-3 italic"
                    style={{ color: accent }}
                  >
                    {p.category}
                  </p>
                )}
                <h3 className="text-[32px] md:text-[40px] font-normal italic leading-tight">
                  {p.title}
                </h3>
                {p.description && (
                  <p className="text-[16px] text-[#4A4132] mt-4 max-w-xl mx-auto leading-[1.8]">
                    {p.description}
                  </p>
                )}
                {p.tags.length > 0 && (
                  <p className="text-[12px] tracking-wider text-[#8A7F66] mt-4">
                    {p.tags.join(' · ')}
                  </p>
                )}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="bg-[#2A2419] text-[#FAF7F0] py-20">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-[14px] tracking-[0.3em] uppercase text-center mb-16" style={{ color: accent }}>
              Services
            </h2>
            <div className="space-y-10">
              {data.services.map((s) => (
                <div key={s.id} className="text-center">
                  <h3 className="text-[28px] font-normal italic">{s.title}</h3>
                  {s.description && (
                    <p className="text-[15px] text-[#C4B99E] mt-3 max-w-xl mx-auto leading-[1.8]">
                      {s.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience & Education */}
      {(data.experience.length > 0 || data.education.length > 0) && (
        <section className="max-w-4xl mx-auto px-6 py-20">
          {data.experience.length > 0 && (
            <>
              <h2 className="text-[14px] tracking-[0.3em] uppercase text-center mb-12" style={{ color: accent }}>
                Experience
              </h2>
              <div className="space-y-8 mb-20">
                {data.experience.map((e) => (
                  <div key={e.id} className="text-center">
                    <p className="text-[12px] tracking-wider text-[#8A7F66] mb-2">
                      {formatDate(e.startDate)} — {e.endDate ? formatDate(e.endDate) : 'Present'}
                    </p>
                    <h3 className="text-[22px] italic">{e.role}</h3>
                    <p className="text-[15px] mt-1">{e.company}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {data.education.length > 0 && (
            <>
              <h2 className="text-[14px] tracking-[0.3em] uppercase text-center mb-12" style={{ color: accent }}>
                Education
              </h2>
              <div className="space-y-6">
                {data.education.map((e) => (
                  <div key={e.id} className="text-center">
                    <p className="text-[12px] tracking-wider text-[#8A7F66] mb-2">{e.year}</p>
                    <h3 className="text-[20px] italic">{e.institution}</h3>
                    {e.degree && <p className="text-[14px] mt-1">{e.degree}</p>}
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* Contact */}
      <footer className="border-t border-[#2A2419]/10 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[13px] tracking-[0.2em] uppercase mb-6" style={{ color: accent }}>
            Say Hello
          </p>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="text-[24px] italic border-b border-current hover:opacity-70 transition"
            >
              {data.profile.email}
            </a>
          )}
          {data.socialLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {data.socialLinks.map((l) => (
                <a
                  key={l.id}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] tracking-wider hover:opacity-70 transition"
                >
                  {l.label || l.platform}
                </a>
              ))}
            </div>
          )}
          <p className="text-[11px] text-[#8A7F66] mt-12 tracking-wider">
            © {new Date().getFullYear()} {data.profile.fullName}
          </p>
        </div>
      </footer>
    </div>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}