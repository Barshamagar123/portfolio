import type { PreviewData } from '../../api/userPreview'
import { getProjectHref, isExternalProjectLink } from './portfolio-links'

export default function MinimalLight({ data }: { data: PreviewData }) {
  const accent = data.settings.primaryColor || '#7C8066'
  const font = data.settings.font || 'Inter'

  return (
    <div
      className="min-h-screen bg-[#F5F4EF] text-[#171816] antialiased"
      style={{ fontFamily: font }}
    >
      {/* ═══ NAVIGATION ═══ */}
      <nav className="sticky top-0 z-30 bg-[#F5F4EF]/90 backdrop-blur-md border-b border-[#D8D7CF]/60">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-[72px] flex items-center justify-between">
          <a href="#" className="text-[15px] font-medium tracking-tight">
            {data.profile.fullName?.split(' ')[0] || 'Portfolio'}
            <span style={{ color: accent }}>.</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-[14px]">
            <a href="#work" className="text-[#777870] hover:text-[#171816] transition-colors">Work</a>
            <a href="#about" className="text-[#777870] hover:text-[#171816] transition-colors">About</a>
            <a href="#contact" className="text-[#777870] hover:text-[#171816] transition-colors">Contact</a>
          </div>
          {data.profile.email && (
            <a
              href={`mailto:${data.profile.email}`}
              className="text-[13px] font-medium px-4 py-2 rounded-full border border-[#171816] hover:bg-[#171816] hover:text-[#F5F4EF] transition-all"
            >
              Let's talk
            </a>
          )}
        </div>
      </nav>

      {/* ═══ HERO — Asymmetric 60/40 ═══ */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-12 py-20 lg:py-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            {/* Availability */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
              <span className="text-[12px] uppercase tracking-[0.15em] text-[#777870] font-medium">
                {data.profile.location || 'Available for work'}
              </span>
            </div>

            {/* Hero heading */}
            <h1 className="text-[clamp(48px,7vw,88px)] font-semibold leading-[0.95] tracking-[-0.035em] mb-8">
              {data.profile.fullName || 'Your Name'}
            </h1>

            {/* Bio */}
            {data.profile.bio && (
              <p className="text-[19px] leading-[1.6] text-[#777870] max-w-[520px] mb-10">
                {data.profile.bio}
              </p>
            )}

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              {data.profile.email && (
                <a
                  href={`mailto:${data.profile.email}`}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-white text-[14px] font-medium transition-all hover:gap-3"
                  style={{ backgroundColor: accent }}
                >
                  Get in touch
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              )}
              {data.profile.resumeUrl && (
                <a
                  href={data.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D8D7CF] text-[14px] font-medium hover:border-[#171816] transition-all"
                >
                  Download CV
                </a>
              )}
            </div>

            {/* Languages */}
            {data.profile.languages.length > 0 && (
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-12 text-[13px] text-[#999994]">
                {data.profile.languages.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </div>
            )}
          </div>

          {/* Portrait */}
          {data.profile.photoUrl && (
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-[24px] opacity-20 blur-2xl"
                  style={{ backgroundColor: accent }}
                />
                <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden bg-[#D8D7CF]">
                  <img
                    src={data.profile.photoUrl}
                    alt={data.profile.fullName || ''}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ═══ SKILLS — minimal pill row ═══ */}
      {data.skills.length > 0 && (
        <section className="border-y border-[#D8D7CF]/60">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#999994] font-medium">
                Stack
              </span>
              {data.skills.map((s, i) => (
                <span key={s.id} className="text-[14px] text-[#171816]">
                  {s.name}
                  {i < data.skills.length - 1 && (
                    <span className="ml-6 text-[#D8D7CF]">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ PROJECTS — the centerpiece ═══ */}
      {data.projects.length > 0 && (
        <section id="work" className="max-w-[1280px] mx-auto px-6 lg:px-12 py-20 lg:py-[140px]">
          {/* Section heading */}
          <div className="flex items-baseline justify-between mb-16 lg:mb-20">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#999994] font-medium mb-3">
                Selected Work
              </p>
              <h2 className="text-[clamp(36px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.03em] max-w-2xl">
                Things I've built,
                <br />
                with care.
              </h2>
            </div>
            <span className="hidden lg:block text-[13px] text-[#999994] font-mono">
              {String(data.projects.length).padStart(2, '0')} projects
            </span>
          </div>

          {/* Project list — alternating layout */}
          <div className="space-y-24 lg:space-y-32">
            {data.projects.map((p, i) => {
              const reversed = i % 2 === 1
              return (
                <a
                  key={p.id}
                  href={getProjectHref(data, p)}
                  target={isExternalProjectLink(data, p) ? '_blank' : undefined}
                  rel={isExternalProjectLink(data, p) ? 'noopener noreferrer' : undefined}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  {/* Image */}
                  <div
                    className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}
                  >
                    <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden bg-[#E8E6E0]">
                      {p.imageUrl ? (
                        <img
                          src={p.imageUrl}
                          alt={p.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="text-[14px] text-[#999994] font-mono uppercase">
                            {p.title}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[12px] font-mono text-[#999994]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px w-8 bg-[#D8D7CF]" />
                      {p.category && (
                        <span className="text-[12px] uppercase tracking-[0.15em] text-[#777870] font-medium">
                          {p.category}
                        </span>
                      )}
                    </div>

                    <h3 className="text-[clamp(28px,3.5vw,42px)] font-semibold leading-[1.1] tracking-[-0.02em] mb-4 group-hover:text-[#333530] transition-colors">
                      {p.title}
                    </h3>

                    {p.description && (
                      <p className="text-[16px] leading-[1.65] text-[#777870] mb-6">
                        {p.description}
                      </p>
                    )}

                    {p.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] px-2.5 py-1 rounded-full bg-white/60 border border-[#D8D7CF]/80 text-[#777870]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-4 text-[13px] font-medium">
                      {p.link && (
                        <span className="text-[#171816] group-hover:gap-2 inline-flex items-center gap-1 transition-all">
                          View live
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      )}
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[#777870] hover:text-[#171816] transition-colors"
                        >
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </a>
              )
            })}
          </div>
        </section>
      )}

      {/* ═══ ABOUT + SERVICES — editorial split ═══ */}
      <section id="about" className="border-t border-[#D8D7CF]/60">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-20 lg:py-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#999994] font-medium mb-3">
                About
              </p>
              <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold leading-[1.15] tracking-[-0.02em]">
                A little context.
              </h2>
            </div>
            <div className="lg:col-span-8">
              {data.profile.bio && (
                <p className="text-[18px] leading-[1.7] text-[#333530] mb-8">
                  {data.profile.bio}
                </p>
              )}

              {data.experience.length > 0 && (
                <div className="mt-12">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#999994] font-medium mb-6">
                    Experience
                  </p>
                  <div className="space-y-0">
                    {data.experience.map((e, i) => (
                      <div
                        key={e.id}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-5 border-t border-[#D8D7CF]/60"
                      >
                        <span className="text-[13px] font-mono text-[#999994]">
                          {formatDate(e.startDate)} — {e.endDate ? formatDate(e.endDate) : 'Present'}
                        </span>
                        <div className="sm:col-span-2">
                          <p className="text-[15px] font-medium text-[#171816]">
                            {e.role}
                            <span className="text-[#999994] font-normal"> · {e.company}</span>
                          </p>
                          {e.description && (
                            <p className="text-[14px] text-[#777870] mt-1.5 leading-relaxed">
                              {e.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {data.education.length > 0 && (
                <div className="mt-12">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#999994] font-medium mb-6">
                    Education
                  </p>
                  <div className="space-y-0">
                    {data.education.map((e) => (
                      <div
                        key={e.id}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-t border-[#D8D7CF]/60"
                      >
                        <span className="text-[13px] font-mono text-[#999994]">
                          {e.year || ''}
                        </span>
                        <div className="sm:col-span-2">
                          <p className="text-[15px] font-medium text-[#171816]">
                            {e.institution}
                          </p>
                          {e.degree && (
                            <p className="text-[14px] text-[#777870]">{e.degree}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES — numbered list, editorial ═══ */}
      {data.services.length > 0 && (
        <section className="border-t border-[#D8D7CF]/60">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-20 lg:py-[120px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#999994] font-medium mb-3">
                  Services
                </p>
                <h2 className="text-[clamp(28px,3.5vw,42px)] font-semibold leading-[1.15] tracking-[-0.02em]">
                  What I do.
                </h2>
              </div>
              <div className="lg:col-span-8">
                <div className="space-y-0">
                  {data.services.map((s, i) => (
                    <div
                      key={s.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 py-6 border-t border-[#D8D7CF]/60 group"
                    >
                      <span className="sm:col-span-1 text-[13px] font-mono text-[#999994]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="sm:col-span-11">
                        <h3 className="text-[22px] font-medium text-[#171816] mb-2">
                          {s.title}
                        </h3>
                        {s.description && (
                          <p className="text-[15px] leading-[1.65] text-[#777870] max-w-2xl">
                            {s.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ CONTACT — Dark section ═══ */}
      <section id="contact" className="bg-[#171816] text-[#F5F4EF]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-24 lg:py-[160px]">
          <div className="max-w-4xl">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7C8066] font-medium mb-6">
              Contact
            </p>
            <h2 className="text-[clamp(40px,7vw,88px)] font-semibold leading-[0.95] tracking-[-0.035em] mb-10">
              Have an idea?
              <br />
              <span className="text-[#7C8066]">Let's build it.</span>
            </h2>

            {data.profile.email && (
              <a
                href={`mailto:${data.profile.email}`}
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#F5F4EF] text-[#171816] text-[15px] font-medium hover:gap-4 transition-all"
              >
                {data.profile.email}
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            )}

            {data.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-x-8 gap-y-3 mt-16 pt-10 border-t border-[#333530]">
                {data.socialLinks.map((l) => (
                  <a
                    key={l.id}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-[#D8D7CF] hover:text-white transition-colors"
                  >
                    {l.label || l.platform} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#333530]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[12px] text-[#777870] font-mono">
              © {new Date().getFullYear()} {data.profile.fullName}
            </span>
            <span className="text-[12px] text-[#777870] font-mono">
              Built with care
            </span>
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