import { gradients, radius, shadows, colors } from './theme'

export const buttonStyles = {
  // Primary (gradient) — for main CTAs
  primary: `inline-flex items-center justify-center gap-2 ${gradients.brand} text-white px-5 py-2.5 ${radius.md} text-sm font-semibold ${shadows.brand} ${gradients.brandHover} hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed transition-all`,

  // Secondary (outlined)
  secondary: `inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-700 px-5 py-2.5 ${radius.md} text-sm font-medium hover:bg-slate-50 disabled:opacity-50 transition`,

  // Ghost (text only)
  ghost: `inline-flex items-center justify-center gap-2 text-slate-600 px-3 py-2 ${radius.md} text-sm font-medium hover:bg-slate-100 transition`,

  // Danger
  danger: `inline-flex items-center justify-center gap-2 bg-rose-600 text-white px-5 py-2.5 ${radius.md} text-sm font-semibold hover:bg-rose-700 disabled:opacity-60 transition`,

  // Sizes
  sizes: {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  },
} as const

export const inputStyles = {
  base: `w-full px-3.5 py-2.5 border border-slate-300 ${radius.md} text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition`,
  error: 'border-rose-300 focus:ring-rose-500',
  withIcon: 'pl-10',
  withIconRight: 'pr-12',
} as const

export const cardStyles = {
  base: `${colors.cardBg} ${radius.lg} border ${colors.cardBorder} ${shadows.card}`,
  hover: `${shadows.cardHover} hover:-translate-y-0.5 transition-all`,
  padding: 'p-6',
  paddingLg: 'p-6 lg:p-8',
} as const

export const badgeStyles = {
  success: `inline-flex items-center gap-1.5 px-2.5 py-1 ${radius.full} text-xs font-medium ${colors.successBg} ${colors.successText} ring-1 ${colors.successRing}`,
  danger: `inline-flex items-center gap-1.5 px-2.5 py-1 ${radius.full} text-xs font-medium ${colors.dangerBg} ${colors.dangerText} ring-1 ${colors.dangerRing}`,
  warning: `inline-flex items-center gap-1.5 px-2.5 py-1 ${radius.full} text-xs font-medium ${colors.warningBg} ${colors.warningText} ring-1 ${colors.warningRing}`,
  neutral: `inline-flex items-center gap-1.5 px-2.5 py-1 ${radius.full} text-xs font-medium ${colors.neutralBg} ${colors.neutralText} ring-1 ${colors.neutralRing}`,
  primary: `inline-flex items-center gap-1.5 px-2.5 py-1 ${radius.full} text-xs font-medium ${colors.primaryLight} ${colors.primaryText} ring-1 ring-indigo-200`,
} as const