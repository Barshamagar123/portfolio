import type { SectionProps } from '../types'

export default function Projects({ data, accent }: SectionProps) {
  if (data.projects.length === 0) return null

  return (
    <section id="projects" className="bg-white border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading index="03" title="Recent Projects" />
        <div className="grid md:grid-cols-2 gap-6">
          {data.projects.map((p: any) => (
            <a
              key={p.id}
              href={p.link || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block bg-[#FAFAF9] border border-[#E5E4DD] rounded-[12px] overflow-hidden hover:border-[var(--accent)]/40 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 ${
                p.featured ? 'md:col-span-2' : ''
              }`}
            >
              <div className={`grid ${p.featured ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                {p.imageUrl && (
                  <div className="aspect-video bg-[#F3F2EC] overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="text-[16px] font-semibold text-[#1C1917] leading-snug">
                      {p.title}
                    </h4>
                    {p.category && (
                      <span
                        className="text-[11px] uppercase tracking-wider font-semibold flex-shrink-0 px-2 py-0.5 rounded-[6px]"
                        style={{
                          backgroundColor: 'color-mix(in srgb, var(--accent) 12%, transparent)',
                          color: accent,
                        }}
                      >
                        {p.category}
                      </span>
                    )}
                  </div>
                  {p.description && (
                    <p className="text-[14px] text-[#78716C] leading-relaxed line-clamp-3">
                      {p.description}
                    </p>
                  )}
                  {p.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.tags.map((t: string) => (
                        <span
                          key={t}
                          className="text-[11px] px-2 py-0.5 rounded-[6px] bg-[#F3F2EC] text-[#57534E]"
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
      </div>
    </section>
  )
}

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <h3 className="text-[20px] font-semibold text-[#1C1917] mb-6 flex items-baseline gap-3 tracking-tight">
      <span className="text-[12px] font-mono text-[#A8A29E]">{index}</span>
      {title}
    </h3>
  )
}