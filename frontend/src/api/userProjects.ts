import api from './axios'

export interface ProjectImage {
  id: string
  projectId: string
  url: string
  caption: string | null
  order: number
  createdAt: string
}

export interface Project {
  id: string
  userId: string
  title: string
  description: string | null
  imageUrl: string | null
  link: string | null
  githubUrl: string | null
  tags: string[]
  category: string | null
  isFeatured: boolean
  isPublished: boolean
  order: number
  slug: string | null
  fullDescription: string | null
  problem: string | null
  solution: string | null
  role: string | null
  duration: string | null
  clientName: string | null
  demoUrl: string | null
  docsUrl: string | null
  galleryImages: ProjectImage[]
  createdAt: string
  updatedAt: string
}

export interface ProjectInput {
  title: string
  description?: string
  link?: string
  githubUrl?: string
  tags?: string[]
  category?: string
  isFeatured?: boolean
  isPublished?: boolean
  fullDescription?: string
  problem?: string
  solution?: string
  role?: string
  duration?: string
  clientName?: string
  demoUrl?: string
  docsUrl?: string
}

export interface ProjectSuggestions {
  tags: string[]
  categories: string[]
}

export async function listProjects(): Promise<{ count: number; projects: Project[] }> {
  const { data } = await api.get('/api/user/projects')
  return data
}

export async function getProject(id: string): Promise<Project> {
  const { data } = await api.get(`/api/user/projects/${id}`)
  return data
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const { data } = await api.post('/api/user/projects', input)
  return data
}

export async function updateProject(id: string, input: Partial<ProjectInput>): Promise<Project> {
  const { data } = await api.put(`/api/user/projects/${id}`, input)
  return data
}

export async function deleteProject(id: string): Promise<{ message: string; id: string }> {
  const { data } = await api.delete(`/api/user/projects/${id}`)
  return data
}

export async function uploadCoverImage(id: string, file: File) {
  const formData = new FormData()
  formData.append('image', file)
  const { data } = await api.post(`/api/user/projects/${id}/cover`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function uploadGalleryImage(id: string, file: File, caption?: string) {
  const formData = new FormData()
  formData.append('image', file)
  if (caption) formData.append('caption', caption)
  const { data } = await api.post(`/api/user/projects/${id}/gallery`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function deleteGalleryImage(projectId: string, imageId: string) {
  const { data } = await api.delete(`/api/user/projects/${projectId}/gallery/${imageId}`)
  return data
}

export async function reorderProjects(orderedIds: string[]) {
  const { data } = await api.put('/api/user/projects/reorder', { orderedIds })
  return data
}

export async function getProjectSuggestions(): Promise<ProjectSuggestions> {
  const { data } = await api.get('/api/user/projects/suggestions')
  return data
}

export async function getPublicProject(username: string, slug: string): Promise<Project> {
  const { data } = await api.get(`/api/public/${username}/projects/${slug}`)
  return data
}