import type { ComponentType } from 'react'
import MinimalLight from './MinimalLight'
import MinimalDark from './MinimalDark'
import ModernGradient from './ModernGradient'
import CorporateClean from './CorporateClean'
import CreativeBold from './CreativeBold'
import ElegantSerif from './ElegantSerif'
import NeonCyber from './NeonCyber'
import PastelSoft from './PastelSoft'
import type { PreviewData } from '../../api/userPreview'

export type PortfolioData = PreviewData
export type ThemeComponent = ComponentType<{ data: PortfolioData }>

export const THEME_MAP: Record<string, ThemeComponent> = {
  'minimal-light': MinimalLight,
  'minimal-dark': MinimalDark,
  'modern-gradient': ModernGradient,
  'corporate-clean': CorporateClean,
  'creative-bold': CreativeBold,
  'elegant-serif': ElegantSerif,
  'neon-cyber': NeonCyber,
  'pastel-soft': PastelSoft,
}

export function getThemeComponent(themeKey: string): ThemeComponent {
  return THEME_MAP[themeKey] || MinimalLight
}