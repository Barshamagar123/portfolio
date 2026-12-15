import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function MinimalDark({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#7C8066'

  return (
    <div
      className="min-h-screen bg-[#171816] text-[#F5F4EF]"
      style={{ fontFamily: data.settings.font }}
    >
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-32">
        <div className="max-w-3xl">
          {data.profile.location && (
            <p
              className="text-[11px] uppercase tracking-[0.15em] font-medium mb-6"
              style={{ color: accent }}
            >
              {data.profile.location}
            </p>
          )}

          <h1 className="text-[clamp(48px,8vw,96px)] font-light leading-[1] tracking-[-0.04em]">
            {data.profile.fullName || 'Your Name'}
          </h1>

          {data.profile.bio && (
            <p className="text-[19px] text-[#D8D7CF] mt-8 max-w-2xl leading-relaxed">
              {data.profile.bio}
            </p>
          )}

          <div className="flex flex-wrap gap-3 mt-12">
            {data.profile.email && (
              <a
                href={`mailto:${data.profile.email}`}
                className="inline-block px-6 py-3 rounded text-[#171816] text-[14px] font-medium"
                style={{ backgroundColor: accent }}
              >
                {data.profile.email}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-[#333530]">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#777870] mb-8">
            Skills
          </h2>
          <div className="space-y-3">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex items-baseline gap-4">
                <span className="text-[20px]">{skill.name}</span>
                {skill.level && (
                  <span className="text-[13px] text-[#777870] font-mono">
                    {skill.level}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-[#333530]">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#777870] mb-8">
            Selected Work
          </h2>
          <div className="space-y-12">
            {data.projects.map((p) => (
              <a
                key={p.id}
                href={getProjectHref(data, p)}
                target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                className="block group"
              >
                {p.imageUrl && (
                  <div className="aspect-[16/9] rounded overflow-hidden bg-[#333530] mb-6">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-[28px] font-medium">{p.title}</h3>
                    {p.description && (
                      <p className="text-[15px] text-[#D8D7CF] mt-2 max-w-2xl">
                        {p.description}
                      </p>
                    )}
                  </div>
                  {p.category && (
                    <span
                      className="text-[11px] uppercase tracking-wider font-mono flex-shrink-0"
                      style={{ color: accent }}
                    >
                      {p.category}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-[#333530]">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#777870] mb-8">
            Services
          </h2>
          <div className="space-y-8">
            {data.services.map((s, i) => (
              <div key={s.id} className="flex gap-6 border-t border-[#333530] pt-6">
                <span className="text-[13px] font-mono" style={{ color: accent }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[22px] font-medium">{s.title}</h3>
                  {s.description && (
                    <p className="text-[14px] text-[#D8D7CF] mt-2">{s.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-[#333530]">
          <h2 className="text-[11px] uppercase tracking-[0.2em] text-[#777870] mb-8">
            Experience
          </h2>
          <div className="space-y-6">
            {data.experience.map((e) => (
              <div key={e.id} className="border-t border-[#333530] pt-6">
                <div className="flex justify-between gap-4 flex-wrap">
                  <div>
                    <h3 className="text-[20px] font-medium">{e.role}</h3>
                    <p className="text-[14px]" style={{ color: accent }}>
                      {e.company}
                    </p>
                  </div>
                  <span className="text-[12px] text-[#777870] font-mono">
                    {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : 'Present'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Social */}
      {data.socialLinks.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-16 border-t border-[#333530]">
          <div className="flex flex-wrap gap-6">
            {data.socialLinks.map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#D8D7CF] hover:text-white transition"
              >
                {l.label || l.platform} ↗
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-[#333530] mt-12">
        <p className="text-[12px] text-[#777870] font-mono">
          © {new Date().getFullYear()} {data.profile.fullName}
        </p>
      </footer>
    </div>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}