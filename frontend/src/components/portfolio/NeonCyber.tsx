import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function NeonCyber({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#00FF9D'

  return (
    <div
      className="min-h-screen bg-[#0A0A0F] text-[#E0E0E0] relative"
      style={{
        fontFamily: data.settings.font,
        backgroundImage: `radial-gradient(circle at 20% 30%, ${accent}10 0%, transparent 50%), radial-gradient(circle at 80% 70%, ${accent}08 0%, transparent 50%)`,
      }}
    >
      {/* Header */}
      <header className="border-b border-[#1A1A24] relative">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: accent, boxShadow: `0 0 10px ${accent}` }}
            />
            <p className="text-[12px] uppercase tracking-widest">
              {data.profile.fullName || 'Your Name'}
            </p>
          </div>
          <p className="text-[11px] uppercase tracking-widest text-[#666]">
            {data.profile.location || '~/portfolio'}
          </p>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <p
          className="text-[11px] uppercase tracking-[0.3em] mb-8"
          style={{ color: accent }}
        >
          &gt; Hello, world
        </p>

        <h1
          className="text-[clamp(40px,8vw,96px)] font-bold leading-none tracking-[-0.03em]"
          style={{
            textShadow: `0 0 40px ${accent}40`,
          }}
        >
          {data.profile.fullName || 'Your Name'}
        </h1>

        {data.profile.bio && (
          <p className="text-[16px] text-[#A0A0B0] mt-8 max-w-2xl leading-relaxed">
            {data.profile.bio}
          </p>
        )}

        <div className="flex flex-wrap gap-3 mt-10">
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="px-6 py-3 text-[13px] uppercase tracking-widest border hover:bg-current/10 transition"
              style={{
                borderColor: accent,
                color: accent,
                boxShadow: `0 0 20px ${accent}30, inset 0 0 20px ${accent}10`,
              }}
            >
              [ Contact Me ]
            </a>
          )}
          {data.profile.resumeUrl && (
            <a
              href={data.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 text-[13px] uppercase tracking-widest border border-[#333] text-[#A0A0B0] hover:border-[#666] hover:text-[#E0E0E0] transition"
            >
              [ Download CV ]
            </a>
          )}
        </div>
      </section>

      {/* Skills — Terminal style */}
      {data.skills.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-t border-[#1A1A24]">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-widest text-[#666]">
              &gt; skills --list
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {data.skills.map((s) => (
              <div
                key={s.id}
                className="px-3 py-2 text-[13px] border border-[#1A1A24] hover:border-current transition"
                style={{ color: accent }}
              >
                <span className="text-[#666]">&gt;</span> {s.name}
                {s.level && (
                  <span className="text-[10px] text-[#444] ml-2">
                    [{s.level}]
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-t border-[#1A1A24]">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-widest text-[#666]">
              &gt; projects --featured
            </p>
          </div>

          <div className="space-y-8">
            {data.projects.map((p, i) => (
              <a
                key={p.id}
                href={getProjectHref(data, p)}
                target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                className="block group border border-[#1A1A24] hover:border-current transition"
                style={{ borderColor: `${accent}30` }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {p.imageUrl && (
                    <div className="aspect-video md:aspect-auto md:col-span-1 bg-[#131320] overflow-hidden">
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    </div>
                  )}
                  <div className={`${p.imageUrl ? 'md:col-span-2' : 'md:col-span-3'} p-6`}>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <p
                        className="text-[11px] uppercase tracking-widest"
                        style={{ color: accent }}
                      >
                        [{String(i + 1).padStart(2, '0')}] {p.category || 'PROJECT'}
                      </p>
                    </div>
                    <h3 className="text-[24px] font-bold mb-2 group-hover:opacity-80 transition">
                      {p.title}
                    </h3>
                    {p.description && (
                      <p className="text-[14px] text-[#A0A0B0] leading-relaxed">
                        {p.description}
                      </p>
                    )}
                    {p.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] uppercase tracking-wider px-2 py-1 border"
                            style={{
                              borderColor: `${accent}40`,
                              color: accent,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-t border-[#1A1A24]">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-widest text-[#666]">
              &gt; services --available
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.services.map((s, i) => (
              <div
                key={s.id}
                className="p-6 border border-[#1A1A24] hover:border-current transition"
                style={{ borderColor: `${accent}20` }}
              >
                <p
                  className="text-[11px] uppercase tracking-widest mb-2"
                  style={{ color: accent }}
                >
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-[18px] font-bold mb-2">{s.title}</h3>
                {s.description && (
                  <p className="text-[13px] text-[#A0A0B0] leading-relaxed">
                    {s.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-t border-[#1A1A24]">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-widest text-[#666]">
              &gt; experience --timeline
            </p>
          </div>
          <div className="space-y-4">
            {data.experience.map((e) => (
              <div
                key={e.id}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border-l-2"
                style={{ borderColor: accent }}
              >
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#666]">
                    {formatDate(e.startDate)} — {e.endDate ? formatDate(e.endDate) : 'Now'}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-[16px] font-bold">{e.role}</h3>
                  <p className="text-[13px] mt-1" style={{ color: accent }}>
                    @ {e.company}
                  </p>
                  {e.description && (
                    <p className="text-[13px] text-[#A0A0B0] mt-2">{e.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-t border-[#1A1A24]">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-widest text-[#666]">
              &gt; education --list
            </p>
          </div>
          <div className="space-y-3">
            {data.education.map((e) => (
              <div key={e.id} className="py-3 border-l-2 pl-4" style={{ borderColor: accent }}>
                <p className="text-[11px] uppercase tracking-wider text-[#666]">
                  {e.year}
                </p>
                <h3 className="text-[15px] font-bold mt-1">{e.institution}</h3>
                {e.degree && (
                  <p className="text-[13px] text-[#A0A0B0] mt-1">{e.degree}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-[#1A1A24]">
        <div className="text-center">
          <p
            className="text-[11px] uppercase tracking-[0.3em] mb-8"
            style={{ color: accent }}
          >
            &gt; connect
          </p>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="inline-block text-[28px] md:text-[40px] font-bold hover:opacity-70 transition"
              style={{ textShadow: `0 0 30px ${accent}50` }}
            >
              {data.profile.email}
            </a>
          )}

          {data.socialLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {data.socialLinks.map((l) => (
                <a
                  key={l.id}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] uppercase tracking-widest px-4 py-2 border transition"
                  style={{
                    borderColor: `${accent}40`,
                    color: accent,
                  }}
                >
                  {l.label || l.platform}
                </a>
              ))}
            </div>
          )}

          <p className="text-[11px] text-[#444] mt-16 tracking-widest">
            © {new Date().getFullYear()} {data.profile.fullName}
          </p>
        </div>
      </section>
    </div>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}