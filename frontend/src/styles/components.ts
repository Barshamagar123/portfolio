import { colors, radius, shadows, motion } from './theme'

export const buttonStyles = {
  primary: `inline-flex items-center justify-center gap-2 bg-[#171816] text-[#F5F4EF] px-6 py-3 ${radius.md} text-[15px] font-medium ${motion.fast} hover:bg-[#333530] active:translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed`,

  secondary: `inline-flex items-center justify-center gap-2 bg-transparent text-[#171816] px-6 py-3 ${radius.md} text-[15px] font-medium border border-[#D8D7CF] ${motion.fast} hover:border-[#171816] hover:bg-[#171816] hover:text-[#F5F4EF] disabled:opacity-50`,

  accent: `inline-flex items-center justify-center gap-2 bg-[#7C8066] text-white px-6 py-3 ${radius.md} text-[15px] font-medium ${motion.fast} hover:bg-[#6A6E55] disabled:opacity-50`,

  ghost: `inline-flex items-center justify-center gap-2 text-[#171816] px-3 py-2 ${radius.md} text-[15px] font-medium border-b border-transparent ${motion.fast} hover:border-[#171816]`,

  danger: `inline-flex items-center justify-center gap-2 bg-[#C84444] text-white px-6 py-3 ${radius.md} text-[15px] font-medium ${motion.fast} hover:bg-[#A83636] disabled:opacity-50`,

  sizes: {
    sm: 'px-3 py-1.5 text-[13px]',
    md: 'px-6 py-3 text-[15px]',
    lg: 'px-8 py-4 text-[16px]',
  },
} as const

export const inputStyles = {
  base: `w-full px-4 py-3 border border-[#D8D7CF] ${radius.md} text-[15px] text-[#171816] placeholder-[#999994] bg-white ${motion.fast} focus:outline-none focus:border-[#171816] focus:ring-2 focus:ring-[#171816]/10`,
  error: 'border-[#C84444] focus:border-[#C84444] focus:ring-[#C84444]/10',
  withIcon: 'pl-10',
  withIconRight: 'pr-12',
} as const

export const cardStyles = {
  base: 'bg-white border border-[#D8D7CF] rounded-[8px]',
  hover: `${motion.base} hover:border-[#171816]`,
  padding: 'p-6',
  paddingLg: 'p-6 lg:p-8',
} as const

export const badgeStyles = {
  primary: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#F5F4EF] text-[#171816] border border-[#D8D7CF]`,
  success: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#E8F3EC] text-[#27804B] border border-[#27804B]/30`,
  warning: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#FCF3E5] text-[#D99A32] border border-[#D99A32]/30`,
  danger: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#F7EBEB] text-[#C84444] border border-[#C84444]/30`,
  neutral: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#F5F4EF] text-[#777870] border border-[#D8D7CF]`,
  dark: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#333530] text-[#F5F4EF] border border-[#333530]`,
} as const