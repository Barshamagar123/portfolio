// Single source of truth — Portfolio design system
// Warm, editorial, professional
// Change a token here → entire app updates

export const colors = {
  // ─── Core surfaces ───
  bg: 'bg-[#F5F4EF]',              // Warm Canvas
  surface: 'bg-white',             // Pure White
  surfaceMuted: 'bg-[#F5F4EF]',
  dark: 'bg-[#171816]',            // Ink Black
  darkSecondary: 'bg-[#333530]',   // Secondary Dark

  // ─── Text ───
  text: 'text-[#171816]',          // Ink Black
  textMuted: 'text-[#777870]',     // Muted text
  textSubtle: 'text-[#999994]',
  textOnDark: 'text-[#F5F4EF]',
  textOnDarkMuted: 'text-[#D8D7CF]',

  // ─── Accent (Muted Olive) ───
  accent: 'text-[#7C8066]',
  accentBg: 'bg-[#7C8066]',
  accentHover: 'hover:bg-[#6A6E55]',
  accentBorder: 'border-[#7C8066]',
  accentRing: 'ring-[#7C8066]',
  accentLight: 'bg-[#F5F4EF]',

  // ─── Borders ───
  border: 'border-[#D8D7CF]',
  borderDark: 'border-[#333530]',
  borderHover: 'hover:border-[#171816]',

  // ─── Semantic ───
  success: 'text-[#27804B]',
  successBg: 'bg-[#E8F3EC]',
  successBorder: 'border-[#27804B]',

  warning: 'text-[#D99A32]',
  warningBg: 'bg-[#FCF3E5]',
  warningBorder: 'border-[#D99A32]',

  danger: 'text-[#C84444]',
  dangerBg: 'bg-[#F7EBEB]',
  dangerBorder: 'border-[#C84444]',
} as const

export const fonts = {
  heading: 'font-[Manrope,sans-serif]',
  body: 'font-[Inter,sans-serif]',
  mono: 'font-[JetBrains_Mono,monospace]',
} as const

export const text = {
  // Headings
  hero: 'font-[Manrope,sans-serif] text-[clamp(48px,8vw,96px)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#171816]',
  h1: 'font-[Manrope,sans-serif] text-[clamp(32px,4vw,48px)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#171816]',
  h2: 'font-[Manrope,sans-serif] text-[clamp(24px,3vw,32px)] font-semibold leading-[1.15] tracking-[-0.01em] text-[#171816]',
  h3: 'font-[Manrope,sans-serif] text-[20px] font-semibold leading-[1.2] text-[#171816]',
  h4: 'font-[Manrope,sans-serif] text-[16px] font-semibold leading-[1.3] text-[#171816]',

  // Body
  bodyLarge: 'text-[17px] leading-[1.6] text-[#171816]',
  body: 'text-[15px] leading-[1.6] text-[#171816]',
  muted: 'text-[14px] leading-[1.6] text-[#777870]',
  subtle: 'text-[13px] leading-[1.5] text-[#999994]',
  label: 'text-[14px] font-medium text-[#171816]',
  meta: 'text-[13px] font-medium text-[#777870]',

  // Mono (technical metadata)
  metaMono: 'font-[JetBrains_Mono,monospace] text-[12px] leading-[1.4] tracking-[0.04em] uppercase text-[#7C8066]',
} as const

export const radius = {
  sm: 'rounded-[3px]',
  md: 'rounded-[6px]',
  lg: 'rounded-[8px]',
  xl: 'rounded-[12px]',
  full: 'rounded-full',
} as const

export const shadows = {
  none: 'shadow-none',
  subtle: 'shadow-[0_1px_2px_rgba(23,24,22,0.04)]',
  sm: 'shadow-sm',
  md: 'shadow-md',
} as const

export const spacing = {
  pagePadding: 'px-5 md:px-8 lg:px-16',
  sectionPy: 'py-16 lg:py-[120px]',
  container: 'max-w-[1280px] mx-auto',
  cardPadding: 'p-6',
  cardPaddingLg: 'p-6 lg:p-8',
} as const

export const motion = {
  fast: 'transition-all duration-150 ease-out',
  base: 'transition-all duration-250 ease-out',
  slow: 'transition-all duration-400 ease-out',
} as const

// ─── Page background ───
export const pageBg = 'bg-[#F5F4EF]'