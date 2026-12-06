import api from './axios'

export interface Theme {
  id: string
  name: string
  description: string | null
  previewUrl: string | null
  templateKey: string
  isDefault: boolean
  isActive: boolean
}

export interface AppearanceCurrent {
  themeId: string | null
  themeName: string | null
  themeKey: string | null
  primaryColor: string
  font: string
}

export interface AppearanceData {
  current: AppearanceCurrent
  themes: Theme[]
}

export interface AppearanceInput {
  themeId?: string | null
  primaryColor?: string
  font?: string
}

export const SUPPORTED_FONTS = ['Inter', 'Manrope', 'JetBrains Mono', 'Roboto', 'Poppins']

export async function getAppearance(): Promise<AppearanceData> {
  const { data } = await api.get('/api/user/appearance')
  return data
}

export async function updateAppearance(input: AppearanceInput): Promise<AppearanceCurrent> {
  const { data } = await api.put('/api/user/appearance', input)
  return data
}

export async function listThemes(): Promise<{ count: number; themes: Theme[] }> {
  const { data } = await api.get('/api/user/appearance/themes')
  return data
}

export async function removeTheme(): Promise<{ themeId: null; message: string }> {
  const { data } = await api.delete('/api/user/appearance/theme')
  return data
}