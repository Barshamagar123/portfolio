import type { ReactNode } from 'react'
import { badgeStyles } from '../styles/components'

interface Props {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'dark'
  children: ReactNode
}

export default function Badge({ variant = 'neutral', children }: Props) {
  return <span className={badgeStyles[variant]}>{children}</span>
}