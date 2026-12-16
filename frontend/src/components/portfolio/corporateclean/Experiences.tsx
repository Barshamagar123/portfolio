import type { SectionProps } from '../types'

export default function Experience({ data, accent }: SectionProps) {
  if (data.experience.length === 0) return null

  return (
    <section id="experience" className="bg-[#FAFAF9] border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading index="04" title="Professional Experience" />
        <div className="divide-y divide-[#E5E4DD]">
          {data.experience.map((e) => (
            <div key={e.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-5">
              <div className="md:col-span-1">
                <p className="text-[13px] text-[#78716C] whitespace-nowrap">
                  {formatDate(e.startDate)} – {e.endDate ? formatDate(e.endDate) : 'Present'}
                </p>
              </div>
              <div className="md:col-span-3">
                <h4 className="text-[16px] font-semibold text-[#1C1917]">{e.role}</h4>
                <p className="text-[14px] font-medium" style={{ color: accent }}>
                  {e.company}
                </p>
                {e.description && (
                  <p className="text-[14px] text-[#78716C] mt-2 leading-relaxed">
                    {e.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function formatDate(date: string | null): string {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <h3 className="text-[20px] font-semibold text-[#1C1917] mb-6 flex items-baseline gap-3 tracking-tight">
      <span className="text-[12px] font-mono text-[#A8A29E]">{index}</span>
      {title}
    </h3>
  )
}