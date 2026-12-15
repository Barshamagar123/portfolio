import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function CorporateClean({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#1E40AF'

  return (
    <div
      className="min-h-screen bg-white text-[#1F2937]"
      style={{ fontFamily: data.settings.font }}
    >
      {/* Header */}
      <header className="border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold text-[#111827]">
              {data.profile.fullName || 'Your Name'}
            </h1>
            {data.profile.location && (
              <p className="text-[13px] text-[#6B7280] mt-0.5">
                {data.profile.location}
              </p>
            )}
          </div>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="text-[13px] font-medium px-4 py-2 rounded text-white"
              style={{ backgroundColor: accent }}
            >
              Contact
            </a>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-b border-[#E5E7EB]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <p
              className="text-[12px] uppercase tracking-wider font-semibold mb-3"
              style={{ color: accent }}
            >
              Professional Profile
            </p>
            <h2 className="text-[40px] font-bold text-[#111827] leading-tight">
              {data.profile.fullName}
            </h2>
            {data.profile.bio && (
              <p className="text-[16px] text-[#4B5563] mt-6 leading-relaxed max-w-2xl">
                {data.profile.bio}
              </p>
            )}
            {data.profile.languages.length > 0 && (
              <div className="mt-6">
                <p className="text-[12px] uppercase tracking-wider text-[#6B7280] mb-2">
                  Languages
                </p>
                <p className="text-[14px] text-[#374151]">
                  {data.profile.languages.join(' · ')}
                </p>
              </div>
            )}
          </div>

          {data.profile.photoUrl && (
            <div className="md:col-span-1">
              <div className="aspect-square rounded-lg overflow-hidden bg-[#F3F4F6]">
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
        <section className="max-w-6xl mx-auto px-6 py-12 border-b border-[#E5E7EB]">
          <h3 className="text-[20px] font-bold text-[#111827] mb-6">
            Core Competencies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {data.skills.map((s) => (
              <div
                key={s.id}
                className="px-4 py-3 border border-[#E5E7EB] rounded text-[14px] text-[#374151]"
              >
                {s.name}
                {s.level && (
                  <span className="block text-[11px] text-[#9CA3AF] mt-0.5">
                    {s.level}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      {data.services.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-b border-[#E5E7EB]">
          <h3 className="text-[20px] font-bold text-[#111827] mb-6">Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.services.map((s) => (
              <div
                key={s.id}
                className="p-6 border border-[#E5E7EB] rounded-lg hover:border-[#1F2937] transition"
              >
                <h4 className="text-[16px] font-semibold text-[#111827]">
                  {s.title}
                </h4>
                {s.description && (
                  <p className="text-[14px] text-[#6B7280] mt-2 leading-relaxed">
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
        <section className="max-w-6xl mx-auto px-6 py-12 border-b border-[#E5E7EB]">
          <h3 className="text-[20px] font-bold text-[#111827] mb-6">
            Recent Projects
          </h3>
          <div className="space-y-6">
            {data.projects.map((p) => (
              <a
                key={p.id}
                href={getProjectHref(data, p)}
                target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                className="block border border-[#E5E7EB] rounded-lg overflow-hidden hover:border-[#1F2937] transition group"
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  {p.imageUrl && (
                    <div className="md:col-span-1 aspect-video md:aspect-auto bg-[#F3F4F6]">
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  )}
                  <div className={`${p.imageUrl ? 'md:col-span-2' : 'md:col-span-3'} p-6`}>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h4 className="text-[18px] font-semibold text-[#111827]">
                        {p.title}
                      </h4>
                      {p.category && (
                        <span
                          className="text-[11px] uppercase tracking-wider font-medium flex-shrink-0"
                          style={{ color: accent }}
                        >
                          {p.category}
                        </span>
                      )}
                    </div>
                    {p.description && (
                      <p className="text-[14px] text-[#6B7280] leading-relaxed">
                        {p.description}
                      </p>
                    )}
                    {p.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] px-2 py-0.5 rounded bg-[#F3F4F6] text-[#374151]"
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

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-b border-[#E5E7EB]">
          <h3 className="text-[20px] font-bold text-[#111827] mb-6">
            Professional Experience
          </h3>
          <div className="space-y-4">
            {data.experience.map((e) => (
              <div
                key={e.id}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4 border-t border-[#E5E7EB]"
              >
                <div className="md:col-span-1">
                  <p className="text-[13px] text-[#6B7280]">
                    {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : 'Present'}
                  </p>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-[16px] font-semibold text-[#111827]">
                    {e.role}
                  </h4>
                  <p className="text-[14px] font-medium" style={{ color: accent }}>
                    {e.company}
                  </p>
                  {e.description && (
                    <p className="text-[14px] text-[#6B7280] mt-2 leading-relaxed">
                      {e.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-12 border-b border-[#E5E7EB]">
          <h3 className="text-[20px] font-bold text-[#111827] mb-6">Education</h3>
          <div className="space-y-3">
            {data.education.map((e) => (
              <div
                key={e.id}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-t border-[#E5E7EB]"
              >
                <div className="md:col-span-1">
                  <p className="text-[13px] text-[#6B7280]">{e.year}</p>
                </div>
                <div className="md:col-span-3">
                  <h4 className="text-[16px] font-semibold text-[#111827]">
                    {e.institution}
                  </h4>
                  {e.degree && (
                    <p className="text-[14px] text-[#6B7280]">{e.degree}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact / Social */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-[#F9FAFB] rounded-lg p-8">
          <h3 className="text-[20px] font-bold text-[#111827] mb-4">
            Get in touch
          </h3>
          <div className="flex flex-wrap gap-4">
            {data.profile.email && (
              <a
                href={`mailto:${data.profile.email}`}
                className="text-[14px] text-[#374151] hover:text-[#111827]"
              >
                {data.profile.email}
              </a>
            )}
            {data.socialLinks.map((l) => (
              <a
                key={l.id}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] text-[#374151] hover:text-[#111827]"
              >
                {l.label || l.platform} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5E7EB] py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-[12px] text-[#9CA3AF]">
          © {new Date().getFullYear()} {data.profile.fullName}
        </div>
      </footer>
    </div>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}