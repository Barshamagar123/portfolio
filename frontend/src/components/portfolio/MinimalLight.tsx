import { getThemeComponent } from './theme-map'
import type { PreviewData } from '../../api/userPreview'

export default function MinimalLight({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#7C8066'

  return (
    <div
      className="min-h-screen bg-[#F5F4EF] text-[#171816]"
      style={{ fontFamily: data.settings.font }}
    >
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            {data.profile.location && (
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
                <span
                  className="text-[11px] uppercase tracking-wider font-medium"
                  style={{ color: accent }}
                >
                  {data.profile.location}
                </span>
              </div>
            )}

            <h1 className="text-[clamp(40px,6vw,72px)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {data.profile.fullName || 'Your Name'}
            </h1>

            {data.profile.bio && (
              <p className="text-[18px] text-[#777870] mt-6 max-w-xl leading-relaxed">
                {data.profile.bio}
              </p>
            )}

            <div className="flex flex-wrap gap-3 mt-8">
              {data.profile.email && (
                <a
                  href={`mailto:${data.profile.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded text-white text-[14px] font-medium"
                  style={{ backgroundColor: accent }}
                >
                  Get in touch →
                </a>
              )}
              {data.profile.resumeUrl && (
                <a
                  href={data.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded border border-[#D8D7CF] text-[14px] font-medium hover:border-[#171816]"
                >
                  Download CV
                </a>
              )}
            </div>
          </div>

          {data.profile.photoUrl && (
            <div className="md:col-span-5">
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-[#D8D7CF]">
                <img
                  src={data.profile.photoUrl}
                  alt={data.profile.fullName || ''}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#D8D7CF]">
          <h2 className="text-[32px] font-semibold mb-8">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span
                key={skill.id}
                className="px-3 py-1.5 rounded border border-[#D8D7CF] text-[14px]"
              >
                {skill.name}
                {skill.level && (
                  <span className="text-[#999994] ml-2 text-[12px]">
                    · {skill.level}
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#D8D7CF]">
          <h2 className="text-[32px] font-semibold mb-8">Services</h2>
          <div className="space-y-6">
            {data.services.map((s, i) => (
              <div key={s.id} className="border-t border-[#D8D7CF] pt-6">
                <div className="flex items-start gap-4">
                  <span className="text-[14px] font-mono" style={{ color: accent }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-semibold">{s.title}</h3>
                    {s.description && (
                      <p className="text-[15px] text-[#777870] mt-2">{s.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#D8D7CF]">
          <h2 className="text-[32px] font-semibold mb-8">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.projects.map((p) => (
              <a
                key={p.id}
                href={p.link || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                {p.imageUrl && (
                  <div className="aspect-video rounded-lg overflow-hidden bg-[#D8D7CF] mb-4">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                {p.category && (
                  <p
                    className="text-[11px] uppercase tracking-wider font-mono mb-1"
                    style={{ color: accent }}
                  >
                    {p.category}
                  </p>
                )}
                <h3 className="text-[22px] font-semibold">{p.title}</h3>
                {p.description && (
                  <p className="text-[15px] text-[#777870] mt-1">{p.description}</p>
                )}
                {p.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#D8D7CF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#D8D7CF]">
          <h2 className="text-[32px] font-semibold mb-8">Experience</h2>
          <div className="space-y-6">
            {data.experience.map((e) => (
              <div key={e.id} className="border-t border-[#D8D7CF] pt-6">
                <h3 className="text-[20px] font-semibold">{e.role}</h3>
                <p className="text-[15px]" style={{ color: accent }}>
                  {e.company}
                </p>
                <p className="text-[13px] text-[#999994] mt-1">
                  {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : 'Present'}
                </p>
                {e.description && (
                  <p className="text-[15px] text-[#777870] mt-2">{e.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#D8D7CF]">
          <h2 className="text-[32px] font-semibold mb-8">Education</h2>
          <div className="space-y-4">
            {data.education.map((e) => (
              <div key={e.id} className="border-t border-[#D8D7CF] pt-4">
                <h3 className="text-[18px] font-semibold">{e.institution}</h3>
                <p className="text-[14px] text-[#777870]">
                  {e.degree}
                  {e.year && ` · ${e.year}`}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Social Links */}
      {data.socialLinks.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#D8D7CF]">
          <h2 className="text-[32px] font-semibold mb-6">Connect</h2>
          <div className="flex flex-wrap gap-3">
            {data.socialLinks.map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded border border-[#D8D7CF] text-[14px] hover:border-[#171816] transition"
              >
                {l.label || l.platform} ↗
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-[#D8D7CF] mt-16">
        <p className="text-[13px] text-[#999994]">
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