// Single source of truth for all design tokens.
// Change a color here → the entire app updates.

export const colors = {
  // ─── Brand ───
  primary: 'indigo',
  primaryGradient: 'from-indigo-600 to-violet-600',
  primaryHover: 'hover:bg-indigo-700',
  primaryText: 'text-indigo-600',
  primaryBg: 'bg-indigo-600',
  primaryLight: 'bg-indigo-50',
  primaryRing: 'ring-indigo-500',
  primaryBorder: 'border-indigo-500',

  // ─── Semantic ───
  success: 'emerald',
  successText: 'text-emerald-600',
  successBg: 'bg-emerald-50',
  successRing: 'ring-emerald-200',

  danger: 'rose',
  dangerText: 'text-rose-600',
  dangerBg: 'bg-rose-50',
  dangerRing: 'ring-rose-200',

  warning: 'amber',
  warningText: 'text-amber-600',
  warningBg: 'bg-amber-50',
  warningRing: 'ring-amber-200',

  info: 'sky',
  infoText: 'text-sky-600',
  infoBg: 'bg-sky-50',

  neutral: 'slate',
  neutralText: 'text-slate-600',
  neutralBg: 'bg-slate-100',
  neutralRing: 'ring-slate-200',

  // ─── Surfaces ───
  pageBg: 'bg-gradient-to-br from-slate-50 via-white to-indigo-50/40',
  cardBg: 'bg-white',
  cardBorder: 'border-slate-200/80',
  cardBorderHover: 'hover:border-indigo-300',
} as const

export const gradients = {
  brand: 'bg-gradient-to-r from-indigo-600 to-violet-600',
  brandHover: 'hover:shadow-indigo-500/30',
  brandLight: 'bg-gradient-to-br from-indigo-50 to-violet-50',
  backdrop: 'bg-gradient-to-br from-slate-50 via-white to-indigo-50/40',
  sidebar: 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950',
  auth: 'bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-800',
} as const

export const radius = {
  sm: 'rounded-lg',
  md: 'rounded-xl',
  lg: 'rounded-2xl',
  xl: 'rounded-3xl',
  full: 'rounded-full',
} as const

export const shadows = {
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  '2xl': 'shadow-2xl',
  brand: 'shadow-lg shadow-indigo-500/20',
  brandHover: 'hover:shadow-indigo-500/30',
  card: 'shadow-sm shadow-slate-200/50',
  cardHover: 'hover:shadow-lg hover:shadow-slate-200/60',
} as const

export const text = {
  h1: 'text-3xl font-bold tracking-tight text-slate-900',
  h2: 'text-2xl font-bold tracking-tight text-slate-900',
  h3: 'text-lg font-semibold text-slate-900',
  h4: 'text-base font-semibold text-slate-900',
  body: 'text-sm text-slate-700',
  muted: 'text-sm text-slate-500',
  subtle: 'text-xs text-slate-400',
  label: 'text-sm font-medium text-slate-700',
} as const

export const spacing = {
  pagePadding: 'p-6 lg:p-10',
  sectionGap: 'mb-8',
  cardPadding: 'p-6',
  cardPaddingLg: 'p-6 lg:p-8',
  cardGap: 'gap-5',
} as const