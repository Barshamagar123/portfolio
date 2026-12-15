import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function CreativeBold({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#FF4D00'

  return (
    <div
      className="min-h-screen bg-[#FFFBEB] text-[#171816]"
      style={{ fontFamily: data.settings.font }}
    >
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="relative">
            <p
              className="text-[12px] uppercase tracking-[0.3em] font-bold mb-6"
              style={{ color: accent }}
            >
              Portfolio / {new Date().getFullYear()}
            </p>
            <h1 className="text-[clamp(56px,14vw,180px)] font-black leading-[0.85] tracking-[-0.05em]">
              {data.profile.fullName?.split(' ')[0] || 'Your'}
              <br />
              <span style={{ color: accent }}>
                {data.profile.fullName?.split(' ').slice(1).join(' ') || 'Name'}
              </span>
            </h1>
          </div>

          {data.profile.bio && (
            <p className="text-[20px] text-[#171816] mt-12 max-w-2xl leading-relaxed font-medium">
              {data.profile.bio}
            </p>
          )}

          <div className="flex flex-wrap gap-3 mt-10">
            {data.profile.email && (
              <a
                href={`mailto:${data.profile.email}`}
                className="px-6 py-3 rounded-full text-white font-bold"
                style={{ backgroundColor: accent }}
              >
                Let's talk →
              </a>
            )}
            {data.profile.resumeUrl && (
              <a
                href={data.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border-2 border-[#171816] font-bold"
              >
                Resume
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Skills — Marquee-style pills */}
      {data.skills.length > 0 && (
        <section className="bg-[#171816] text-[#FFFBEB] py-8 overflow-hidden">
          <div className="flex gap-6 px-6">
            {data.skills.map((s) => (
              <span
                key={s.id}
                className="text-[20px] font-black whitespace-nowrap"
              >
                {s.name} <span style={{ color: accent }}>●</span>
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects — Large cards */}
      {data.projects.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-[48px] md:text-[72px] font-black leading-tight tracking-[-0.03em] mb-12">
            Selected <span style={{ color: accent }}>Work.</span>
          </h2>

          <div className="space-y-16">
            {data.projects.map((p, i) => (
              <a
                key={p.id}
                href={getProjectHref(data, p)}
                target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                className="group block"
              >
                {p.imageUrl && (
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 bg-[#F3E8CE]">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p
                      className="text-[12px] uppercase tracking-widest font-bold mb-2"
                      style={{ color: accent }}
                    >
                      {String(i + 1).padStart(2, '0')} — {p.category || 'Project'}
                    </p>
                    <h3 className="text-[40px] md:text-[56px] font-black leading-tight tracking-tight">
                      {p.title}
                    </h3>
                    {p.description && (
                      <p className="text-[16px] text-[#525252] mt-3 max-w-2xl">
                        {p.description}
                      </p>
                    )}
                  </div>
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 flex-shrink-0">
                      {p.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[12px] px-3 py-1 rounded-full border border-[#171816]/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="bg-[#171816] text-[#FFFBEB] py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-[48px] md:text-[72px] font-black leading-tight tracking-[-0.03em] mb-12">
              What I <span style={{ color: accent }}>Do.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.services.map((s, i) => (
                <div
                  key={s.id}
                  className="p-8 rounded-2xl border-2 border-[#FFFBEB]/20 hover:border-[#FFFBEB]/50 transition"
                >
                  <p
                    className="text-[14px] font-mono font-bold mb-3"
                    style={{ color: accent }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-[28px] font-black leading-tight">
                    {s.title}
                  </h3>
                  {s.description && (
                    <p className="text-[15px] text-[#FFFBEB]/70 mt-3 leading-relaxed">
                      {s.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-[48px] md:text-[72px] font-black leading-tight tracking-[-0.03em] mb-12">
            Journey.
          </h2>
          <div className="space-y-6">
            {data.experience.map((e) => (
              <div
                key={e.id}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-t-2 border-[#171816]"
              >
                <div>
                  <p className="text-[13px] font-mono font-bold" style={{ color: accent }}>
                    {formatDate(e.startDate)} — {e.endDate ? formatDate(e.endDate) : 'Now'}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-[24px] font-black">{e.role}</h3>
                  <p className="text-[16px] font-medium mt-1">{e.company}</p>
                  {e.description && (
                    <p className="text-[14px] text-[#525252] mt-2">{e.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="bg-[#171816] text-[#FFFBEB] py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[clamp(48px,10vw,120px)] font-black leading-[0.9] tracking-[-0.04em]">
            Let's build
            <br />
            <span style={{ color: accent }}>something bold.</span>
          </h2>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="inline-block mt-12 px-10 py-5 rounded-full text-[18px] font-black"
              style={{ backgroundColor: accent, color: '#FFFBEB' }}
            >
              {data.profile.email} →
            </a>
          )}

          <div className="flex flex-wrap justify-center gap-6 mt-16">
            {data.socialLinks.map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-bold hover:opacity-70 transition"
              >
                {l.label || l.platform} ↗
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}