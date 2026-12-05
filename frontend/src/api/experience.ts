
import api from './axios'

export interface Experience {
  id: string
  company: string
  role: string
  startDate: string | null
  endDate: string | null
  description: string | null
  isCurrent: boolean
  order: number
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export interface ExperiencePayload {
  company: string
  role: string
  startDate: string | null
  endDate: string | null
  description: string | null
  isCurrent: boolean
}

interface ExperienceResponse {
  success: boolean
  message?: string
  data: Experience | Experience[]
}

const BASE_URL = '/api/user/experience'

export async function getExperiences(): Promise<Experience[]> {
  const response = await api.get<ExperienceResponse>(BASE_URL)

  if (!Array.isArray(response.data.data)) {
    throw new Error('Invalid experience response from server')
  }

  return response.data.data
}

export async function getExperienceById(
  experienceId: string
): Promise<Experience> {
  const response = await api.get<ExperienceResponse>(
    `${BASE_URL}/${experienceId}`
  )

  if (Array.isArray(response.data.data)) {
    throw new Error('Invalid experience response from server')
  }

  return response.data.data
}

export async function createExperience(
  payload: ExperiencePayload
): Promise<Experience> {
  const response = await api.post<ExperienceResponse>(BASE_URL, payload)

  if (Array.isArray(response.data.data)) {
    throw new Error('Invalid experience response from server')
  }

  return response.data.data
}

export async function updateExperience(
  experienceId: string,
  payload: Partial<ExperiencePayload>
): Promise<Experience> {
  const response = await api.put<ExperienceResponse>(
    `${BASE_URL}/${experienceId}`,
    payload
  )

  if (Array.isArray(response.data.data)) {
    throw new Error('Invalid experience response from server')
  }

  return response.data.data
}

export async function deleteExperience(
  experienceId: string
): Promise<void> {
  await api.delete(`${BASE_URL}/${experienceId}`)
}
