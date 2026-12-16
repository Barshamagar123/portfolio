import type { SectionProps } from '../types'

export default function Skills({ data }: SectionProps) {
  if (data.skills.length === 0) return null

  return (
    <section id="skills" className="bg-white border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading index="01" title="Core Competencies" />
        <div className="space-y-6">
          {groupByCategory(data.skills).map(([category, skills]) => (
            <div key={category}>
              <p className="text-[11px] uppercase tracking-wider text-[#A8A29E] font-medium mb-3">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <div
                    key={s.id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FAFAF9] border border-[#E5E4DD] text-[13px] text-[#1C1917]"
                  >
                    <span>{s.name}</span>
                    {s.level && (
                      <span className="text-[11px] text-[#A8A29E]">· {s.level}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function groupByCategory(skills: any[]): [string, any[]][] {
  const map = new Map<string, any[]>()
  for (const s of skills) {
    const c = s.category || 'Other'
    if (!map.has(c)) map.set(c, [])
    map.get(c)!.push(s)
  }
  return [...map.entries()]
}

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <h3 className="text-[20px] font-semibold text-[#1C1917] mb-6 flex items-baseline gap-3 tracking-tight">
      <span className="text-[12px] font-mono text-[#A8A29E]">{index}</span>
      {title}
    </h3>
  )
}