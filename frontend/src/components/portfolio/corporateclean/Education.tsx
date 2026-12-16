import type { SectionProps } from '../types'

export default function Education({ data }: SectionProps) {
  if (data.education.length === 0) return null

  return (
    <section className="bg-white border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading index="05" title="Education" />
        <div className="divide-y divide-[#E5E4DD]">
          {data.education.map((e) => (
            <div key={e.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 py-4">
              <div className="md:col-span-1">
                <p className="text-[13px] text-[#78716C]">{e.year}</p>
              </div>
              <div className="md:col-span-3">
                <h4 className="text-[16px] font-semibold text-[#1C1917]">{e.institution}</h4>
                {e.degree && <p className="text-[14px] text-[#78716C]">{e.degree}</p>}
              </div>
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