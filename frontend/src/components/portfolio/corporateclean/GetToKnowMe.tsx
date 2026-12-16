import type { SectionProps } from '../types'

export default function GetToKnowMe({ data }: SectionProps) {
  const { age, location, email, languages, phone } = data.profile
  const hasAny = age || location || email || (languages?.length ?? 0) > 0 || phone
  if (!hasAny) return null

  return (
    <section className="bg-[#FAFAF9] border-b border-[#E5E4DD]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <SectionHeading index="00" title="Get to Know Me" />
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {location && <Item label="Location" value={location} />}
          {age && <Item label="Age" value={String(age)} />}
          {languages?.length > 0 && <Item label="Languages" value={languages.join(' · ')} />}
          {email && <Item label="Email" value={email} />}
          {phone && <Item label="Phone" value={phone} />}
        </dl>
      </div>
    </section>
  )
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-wider text-[#A8A29E] mb-1">{label}</dt>
      <dd className="text-[14px] text-[#1C1917]">{value}</dd>
    </div>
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