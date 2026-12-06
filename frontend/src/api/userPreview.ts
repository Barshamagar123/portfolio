import api from './axios'

export interface PreviewData {
  user: { username: string | null; email: string }
  profile: {
    fullName: string | null
    bio: string | null
    photoUrl: string | null
    location: string | null
    age: number | null
    languages: string[]
    email: string
    phone: string | null
    resumeUrl: string | null
  }
  skills: Array<{ id: string; name: string; level: string | null; category: string | null }>
  experience: Array<{
    id: string
    company: string
    role: string
    startDate: string | null
    endDate: string | null
    description: string | null
  }>
  education: Array<{
    id: string
    institution: string
    degree: string | null
    year: string | null
    description: string | null
  }>
  projects: Array<{
    id: string
    title: string
    description: string | null
    imageUrl: string | null
    link: string | null
    githubUrl: string | null
    tags: string[]
    category: string | null
    slug: string | null
    isFeatured: boolean
    galleryImages: Array<{ id: string; url: string; caption: string | null }>
  }>
  services: Array<{ id: string; title: string; description: string | null; iconUrl: string | null }>
  socialLinks: Array<{ id: string; platform: string; url: string; label: string | null }>
  settings: {
    themeKey: string
    themeName: string
    primaryColor: string
    font: string
  }
  isPublished: boolean
  isPreview: boolean
}

export async function getPreviewData(themeOverride?: string): Promise<PreviewData> {
  const params = themeOverride ? { theme: themeOverride } : {}
  const { data } = await api.get('/api/user/preview', { params })
  return data
}