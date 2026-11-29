import type { ReactNode } from 'react'
import { cardStyles } from '../styles/components'

interface Props {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'default' | 'lg' | 'none'
}

export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'default',
}: Props) {
  const paddingClass =
    padding === 'none'
      ? ''
      : padding === 'lg'
      ? cardStyles.paddingLg
      : cardStyles.padding

  return (
    <div
      className={`${cardStyles.base} ${hover ? cardStyles.hover : ''} ${paddingClass} ${className}`}
    >
      {children}
    </div>
  )
}