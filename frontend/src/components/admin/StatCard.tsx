interface StatCardProps {
  label: string
  value: string | number
  subtitle?: string
  icon: 'users' | 'check' | 'ban' | 'calendar' | 'trending' | 'clock'
  color: 'indigo' | 'emerald' | 'rose' | 'amber' | 'violet' | 'slate'
}

const ICONS = {
  users: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  ),
  check: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
  ban: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
  ),
  calendar: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  ),
  trending: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  ),
  clock: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
}

const THEMES = {
  indigo: {
    bg: 'bg-indigo-50',
    text: 'text-indigo-600',
    ring: 'ring-indigo-100',
    bar: 'bg-indigo-600',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-600',
    ring: 'ring-emerald-100',
    bar: 'bg-emerald-600',
  },
  rose: {
    bg: 'bg-rose-50',
    text: 'text-rose-600',
    ring: 'ring-rose-100',
    bar: 'bg-rose-600',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-600',
    ring: 'ring-amber-100',
    bar: 'bg-amber-600',
  },
  violet: {
    bg: 'bg-violet-50',
    text: 'text-violet-600',
    ring: 'ring-violet-100',
    bar: 'bg-violet-600',
  },
  slate: {
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    ring: 'ring-slate-200',
    bar: 'bg-slate-600',
  },
}

export default function StatCard({
  label,
  value,
  subtitle,
  icon,
  color,
}: StatCardProps) {
  const theme = THEMES[color]
  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      {/* Accent bar */}
      <div className={`absolute top-0 left-0 h-1 w-full ${theme.bar} opacity-70`} />

      <div className="flex items-start justify-between mb-5">
        <span className="text-[13px] font-medium text-slate-500 uppercase tracking-wide">
          {label}
        </span>
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center ${theme.bg} ${theme.text} ring-4 ${theme.ring} transition-transform group-hover:scale-105`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {ICONS[icon]}
          </svg>
        </div>
      </div>

      <div className="text-[34px] font-bold text-slate-900 leading-none tracking-tight">
        {value}
      </div>
      {subtitle && (
        <p className="text-[13px] text-slate-500 mt-2">{subtitle}</p>
      )}
    </div>
  )
}