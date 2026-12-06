import api from './axios'

export interface SocialLink {
  id: string
  platform: string
  url: string
  label: string | null
  order: number
  createdAt: string
  updatedAt: string
}

export interface SocialLinkInput {
  platform: string
  url: string
  label?: string
}

export interface PlatformSuggestions {
  platforms: string[]
}

export async function listSocialLinks(): Promise<{ count: number; links: SocialLink[] }> {
  const { data } = await api.get('/api/user/social')
  return data
}

export async function createSocialLink(input: SocialLinkInput): Promise<SocialLink> {
  const { data } = await api.post('/api/user/social', input)
  return data
}

export async function updateSocialLink(
  id: string,
  input: Partial<SocialLinkInput>
): Promise<SocialLink> {
  const { data } = await api.put(`/api/user/social/${id}`, input)
  return data
}

export async function deleteSocialLink(id: string): Promise<{ message: string; id: string }> {
  const { data } = await api.delete(`/api/user/social/${id}`)
  return data
}

export async function reorderSocialLinks(orderedIds: string[]) {
  const { data } = await api.put('/api/user/social/reorder', { orderedIds })
  return data
}

export async function getPlatformSuggestions(): Promise<PlatformSuggestions> {
  const { data } = await api.get('/api/user/social/suggestions')
  return data
}