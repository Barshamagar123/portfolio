import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function PastelSoft({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#C084FC'

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#FDF2F8] via-[#F0F9FF] to-[#F0FDF4] text-[#4C3D5A]"
      style={{ fontFamily: data.settings.font }}
    >
      {/* Header */}
      <header className="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
            style={{ backgroundColor: accent }}
          >
            {(data.profile.fullName || 'Y').charAt(0).toUpperCase()}
          </div>
          <p className="text-[16px] font-bold">
            {data.profile.fullName || 'Your Name'}
          </p>
        </div>
        {data.profile.email && (
          <a
            href={`mailto:${data.profile.email}`}
            className="text-[13px] font-semibold px-5 py-2 rounded-full bg-white shadow-sm hover:shadow-md transition"
            style={{ color: accent }}
          >
            Say hello 👋
          </a>
        )}
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-white rounded-3xl p-10 md:p-16 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              {data.profile.location && (
                <span
                  className="inline-block text-[12px] font-semibold px-3 py-1 rounded-full mb-6"
                  style={{
                    backgroundColor: `${accent}20`,
                    color: accent,
                  }}
                >
                  📍 {data.profile.location}
                </span>
              )}

              <h1 className="text-[clamp(32px,5vw,56px)] font-black leading-tight tracking-tight">
                Hi, I'm{' '}
                <span style={{ color: accent }}>
                  {data.profile.fullName || 'Your Name'}
                </span>
              </h1>

              {data.profile.bio && (
                <p className="text-[16px] text-[#6B5B7A] mt-6 leading-relaxed">
                  {data.profile.bio}
                </p>
              )}

              {data.profile.languages.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-6">
                  {data.profile.languages.map((lang) => (
                    <span
                      key={lang}
                      className="text-[12px] px-3 py-1 rounded-full bg-white border border-[#E8DBF0]"
                    >
                      🌍 {lang}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {data.profile.photoUrl && (
              <div className="md:col-span-1">
                <div className="aspect-square rounded-full overflow-hidden max-w-[200px] mx-auto border-4 border-white shadow-lg">
                  <img
                    src={data.profile.photoUrl}
                    alt={data.profile.fullName || ''}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-8">
          <h2 className="text-[20px] font-bold mb-4 flex items-center gap-2">
            <span>✨</span> Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span
                key={s.id}
                className="px-4 py-2 rounded-full bg-white shadow-sm text-[14px] font-medium"
              >
                {s.name}
                {s.level && (
                  <span className="ml-2 text-[11px] text-[#A895B8]">
                    {s.level}
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-[20px] font-bold mb-6 flex items-center gap-2">
            <span>🎨</span> What I Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.services.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-[16px] font-bold mb-2">{s.title}</h3>
                {s.description && (
                  <p className="text-[13px] text-[#6B5B7A] leading-relaxed">
                    {s.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-[20px] font-bold mb-6 flex items-center gap-2">
            <span>🚀</span> Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.projects.map((p) => (
              <a
                key={p.id}
                href={getProjectHref(data, p)}
                target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition group"
              >
                {p.imageUrl && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-5">
                  {p.category && (
                    <span
                      className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2"
                      style={{
                        backgroundColor: `${accent}20`,
                        color: accent,
                      }}
                    >
                      {p.category}
                    </span>
                  )}
                  <h3 className="text-[18px] font-bold mb-2">{p.title}</h3>
                  {p.description && (
                    <p className="text-[13px] text-[#6B5B7A] leading-relaxed">
                      {p.description}
                    </p>
                  )}
                  {p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-[#F0F9FF] text-[#4C3D5A]"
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

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-[20px] font-bold mb-6 flex items-center gap-2">
            <span>💼</span> Experience
          </h2>
          <div className="space-y-3">
            {data.experience.map((e) => (
              <div
                key={e.id}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-[16px] font-bold">{e.role}</h3>
                    <p className="text-[13px] font-semibold mt-0.5" style={{ color: accent }}>
                      {e.company}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#A895B8] bg-[#F0F9FF] px-2 py-1 rounded-full">
                    {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : 'Now'}
                  </span>
                </div>
                {e.description && (
                  <p className="text-[13px] text-[#6B5B7A] leading-relaxed mt-2">
                    {e.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-[20px] font-bold mb-6 flex items-center gap-2">
            <span>🎓</span> Education
          </h2>
          <div className="space-y-3">
            {data.education.map((e) => (
              <div key={e.id} className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="text-[15px] font-bold">{e.institution}</h3>
                {e.degree && (
                  <p className="text-[13px] text-[#6B5B7A] mt-1">
                    {e.degree} {e.year && `· ${e.year}`}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div
          className="rounded-3xl p-10 md:p-16 text-center"
          style={{ backgroundColor: accent }}
        >
          <h2 className="text-[28px] md:text-[40px] font-black text-white leading-tight mb-4">
            Let's create something lovely together.
          </h2>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="inline-block mt-6 px-8 py-3 rounded-full bg-white text-[15px] font-bold hover:scale-105 transition"
              style={{ color: accent }}
            >
              {data.profile.email} →
            </a>
          )}

          {data.socialLinks.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {data.socialLinks.map((l) => (
                <a
                  key={l.id}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-semibold px-4 py-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition"
                >
                  {l.label || l.platform}
                </a>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-[11px] text-[#A895B8] mt-8">
          © {new Date().getFullYear()} {data.profile.fullName}
        </p>
      </section>
    </div>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}