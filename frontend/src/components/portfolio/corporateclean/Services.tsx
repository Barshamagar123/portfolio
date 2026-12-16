import type { SectionProps } from '../types'

export default function Services({ data }: SectionProps) {
  if (!data.services?.length) return null

  return (
    <section className="bg-[#FAFAF9] border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading index="02" title="Services" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.services.map((s: any) => (
            <div
              key={s.id}
              className="p-6 bg-white border border-[#E5E4DD] rounded-[12px] hover:border-[var(--accent)]/40 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
            >
              <h4 className="text-[16px] font-semibold text-[#1C1917]">{s.title}</h4>
              {s.description && (
                <p className="text-[14px] text-[#78716C] mt-2 leading-relaxed">
                  {s.description}
                </p>
              )}
            </div>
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