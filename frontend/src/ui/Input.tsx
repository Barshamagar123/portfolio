import type { InputHTMLAttributes, ReactNode } from 'react'
import { inputStyles } from '../styles/components'
import { text } from '../styles/theme'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  requiredMark?: boolean
}

export default function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  requiredMark,
  id,
  className = '',
  ...rest
}: Props) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className={`block ${text.label} mb-1.5`}>
          {label}
          {requiredMark && <span className="text-rose-500 ml-0.5">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            {leftIcon}
          </div>
        )}

        <input
          id={id}
          {...rest}
          className={`${inputStyles.base} ${error ? inputStyles.error : ''} ${
            leftIcon ? inputStyles.withIcon : ''
          } ${rightIcon ? inputStyles.withIconRight : ''} ${className}`}
        />

        {rightIcon && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            {rightIcon}
          </div>
        )}
      </div>

      {hint && !error && <p className={`${text.subtle} mt-1.5`}>{hint}</p>}
      {error && <p className="text-sm text-rose-600 mt-1.5">{error}</p>}
    </div>
  )
}