import type { InputHTMLAttributes, ReactNode } from 'react'
import { inputStyles } from '../styles/components'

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
        <label htmlFor={id} className="block text-[13px] font-medium text-[#171816] mb-2">
          {label}
          {requiredMark && <span className="text-[#C84444] ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#999994]">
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

      {hint && !error && <p className="text-[12px] text-[#999994] mt-1.5">{hint}</p>}
      {error && <p className="text-[13px] text-[#C84444] mt-1.5">{error}</p>}
    </div>
  )
}