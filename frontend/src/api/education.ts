
import api from './axios'

export interface Education {
  id: string
  institution: string
  degree: string | null
  fieldOfStudy: string | null
  year: string | null
  isCurrent: boolean
  description: string | null
  order: number
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export interface EducationPayload {
  institution: string
  degree?: string | null
  fieldOfStudy?: string | null
  year?: string | null
  isCurrent?: boolean
  description?: string | null
}

interface EducationResponse {
  success: boolean
  message?: string
  error?: string
  data: Education | Education[]
}

const BASE_URL = '/api/user/education'

export async function getEducations(): Promise<Education[]> {
  const response = await api.get<EducationResponse>(BASE_URL)

  if (!response.data.success || !Array.isArray(response.data.data)) {
    throw new Error('Invalid education response from server.')
  }

  return response.data.data
}

export async function getEducationById(
  educationId: string
): Promise<Education> {
  const response = await api.get<EducationResponse>(
    `${BASE_URL}/${educationId}`
  )

  if (!response.data.success || Array.isArray(response.data.data)) {
    throw new Error('Failed to fetch education record.')
  }

  return response.data.data
}

export async function createEducation(
  payload: EducationPayload
): Promise<Education> {
  const response = await api.post<EducationResponse>(
    BASE_URL,
    payload
  )

  if (!response.data.success || Array.isArray(response.data.data)) {
    throw new Error(
      response.data.error || 'Failed to create education record.'
    )
  }

  return response.data.data
}

export async function updateEducation(
  educationId: string,
  payload: Partial<EducationPayload>
): Promise<Education> {
  const response = await api.put<EducationResponse>(
    `${BASE_URL}/${educationId}`,
    payload
  )

  if (!response.data.success || Array.isArray(response.data.data)) {
    throw new Error(
      response.data.error || 'Failed to update education record.'
    )
  }

  return response.data.data
}

export async function deleteEducation(
  educationId: string
): Promise<void> {
  const response = await api.delete<EducationResponse>(
    `${BASE_URL}/${educationId}`
  )

  if (!response.data.success) {
    throw new Error(
      response.data.error || 'Failed to delete education record.'
    )
  }
}
