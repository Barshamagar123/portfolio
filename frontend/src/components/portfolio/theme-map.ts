import { lazy } from 'react'

export const themeMap = {
  'corporate-clean': lazy(() => import('./corporateclean')),
} as const

export type TemplateKey = keyof typeof themeMap

export function getThemeComponent(key: string) {
  return themeMap[key as TemplateKey] ?? themeMap['corporate-clean']
}

export const validTemplateKeys = Object.keys(themeMap) as TemplateKey[]