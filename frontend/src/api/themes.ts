import api from './axios'

export interface Theme {
  id: string
  name: string
  description: string | null
  previewUrl: string | null
  templateKey: string
  isActive: boolean
  isDefault: boolean
  createdAt: string
  userCount?: number
}

export interface CreateThemeInput {
  name: string
  templateKey: string
  description?: string
  previewUrl?: string
  isDefault?: boolean
}

export type UpdateThemeInput = Partial<CreateThemeInput> & {
  isActive?: boolean
}

export async function listThemes(): Promise<{ count: number; themes: Theme[] }> {
  const { data } = await api.get('/api/superadmin/themes')
  return data
}

export async function createTheme(input: CreateThemeInput): Promise<Theme> {
  const { data } = await api.post('/api/superadmin/themes', input)
  return data
}

export async function updateTheme(id: string, input: UpdateThemeInput): Promise<Theme> {
  const { data } = await api.put(`/api/superadmin/themes/${id}`, input)
  return data
}

export async function deleteTheme(
  id: string,
  force = false
): Promise<{ message: string; id: string }> {
  const { data } = await api.delete(`/api/superadmin/themes/${id}`, {
    params: force ? { force: true } : {},
  })
  return data
}