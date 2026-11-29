import type { ReactNode } from 'react'
import { badgeStyles } from '../styles/components'

interface Props {
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'neutral'
  dot?: boolean
  children: ReactNode
}

const DOT_COLORS = {
  primary: 'bg-indigo-500',
  success: 'bg-emerald-500',
  danger: 'bg-rose-500',
  warning: 'bg-amber-500',
  neutral: 'bg-slate-400',
}

export default function Badge({ variant = 'neutral', dot = false, children }: Props) {
  return (
    <span className={badgeStyles[variant]}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[variant]}`} />}
      {children}
    </span>
  )
}