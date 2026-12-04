
import api from './axios'

// ============================================
// SKILL TYPES
// ============================================

export interface Skill {
  id: string
  userId: string
  name: string
  category: string | null
  level: string | null
  logoUrl: string | null
  logoPublicId: string | null
  order: number
  createdAt: string
  updatedAt: string
}

export interface SkillOptions {
  categories: string[]
  levels: string[]
}

interface ApiResponse<T> {
  success: boolean
  message?: string
  data: T
}

export interface SkillPayload {
  name: string
  category?: string | null
  level?: string | null
}

// ============================================
// GET ALL SKILLS
// ============================================

export const getSkills = async (): Promise<Skill[]> => {
  const response = await api.get<ApiResponse<Skill[]>>(
    '/api/user/skills'
  )

  return response.data.data
}

// ============================================
// GET DYNAMIC SKILL OPTIONS
// ============================================

export const getSkillOptions = async (): Promise<SkillOptions> => {
  const response = await api.get<ApiResponse<SkillOptions>>(
    '/api/user/skills/options'
  )

  return response.data.data
}

// ============================================
// CREATE SKILL
// ============================================

export const createSkill = async (
  payload: SkillPayload
): Promise<Skill> => {
  const response = await api.post<ApiResponse<Skill>>(
    '/api/user/skills',
    payload
  )

  return response.data.data
}

// ============================================
// UPDATE SKILL
// ============================================

export const updateSkill = async (
  skillId: string,
  payload: SkillPayload
): Promise<Skill> => {
  const response = await api.put<ApiResponse<Skill>>(
    `/api/user/skills/${skillId}`,
    payload
  )

  return response.data.data
}

// ============================================
// UPLOAD OR REPLACE SKILL LOGO
// ============================================

export const uploadSkillLogo = async (
  skillId: string,
  file: File
): Promise<Skill> => {
  if (!file) {
    throw new Error('Please select a logo to upload.')
  }

  const formData = new FormData()

  // This field name must match upload.single('logo') in Express.
  formData.append('logo', file)

  const response = await api.post<ApiResponse<Skill>>(
    `/api/user/skills/${skillId}/logo`,
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  )

  return response.data.data
}

// ============================================
// DELETE SKILL LOGO
// ============================================

export const deleteSkillLogo = async (
  skillId: string
): Promise<void> => {
  await api.delete(`/api/user/skills/${skillId}/logo`)
}

// ============================================
// DELETE SKILL
// ============================================

export const deleteSkill = async (
  skillId: string
): Promise<void> => {
  await api.delete(`/api/user/skills/${skillId}`)
}
