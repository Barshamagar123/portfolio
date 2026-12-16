import type { SectionProps } from '../types'

export default function Hero({ data, accent }: SectionProps) {
  return (
    <section id="top" className="relative bg-white border-b border-[#E5E4DD] overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-2">
            <p
              className="text-[11px] uppercase tracking-[0.08em] font-semibold mb-3 flex items-center gap-2"
              style={{ color: accent }}
            >
              <span className="inline-block w-6 h-px bg-current" />
              Professional Profile
            </p>
            <h1 className="text-[44px] font-bold text-[#1C1917] leading-[1.1] tracking-tight">
              {data.profile.fullName || 'Your Name'}
            </h1>
            {data.profile.bio && (
              <p className="text-[16px] text-[#57534E] mt-6 leading-relaxed max-w-2xl">
                {data.profile.bio}
              </p>
            )}
            {data.profile.languages?.length > 0 && (
              <div className="mt-8 flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-wider text-[#A8A29E] font-medium">
                  Languages
                </span>
                <span className="text-[14px] text-[#57534E]">
                  {data.profile.languages.join(' · ')}
                </span>
              </div>
            )}
          </div>

          {data.profile.photoUrl && (
            <div className="md:col-span-1">
              <div className="aspect-square rounded-[16px] overflow-hidden bg-[#F3F2EC] border border-[#E5E4DD]">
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
  )
}