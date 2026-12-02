
import api from './axios'

// Profile response from backend
export interface ProfileData {
  id?: string
  fullName: string | null
  age: number | null
  location: string | null
  email: string
  languages: string[]
  bio: string | null
  phone: string | null
  photoUrl: string | null
  resumeUrl: string | null
  username: string | null
  isProfileComplete: boolean
}

// Profile update request
export interface UpdateProfileData {
  fullName?: string
  age?: number | null
  location?: string
  languages?: string[]
  bio?: string
  phone?: string
  resumeUrl?: string | null
}

// GET PROFILE
export async function getProfile(): Promise<ProfileData> {
  const response = await api.get<ProfileData>('/api/user/profile')
  return response.data
}

// UPDATE PROFILE
export async function updateProfile(
  data: UpdateProfileData
): Promise<ProfileData> {
  const response = await api.put<ProfileData>(
    '/api/user/profile',
    data
  )
  return response.data
}

// UPLOAD PROFILE PHOTO
export async function uploadProfilePhoto(
  file: File
): Promise<{ message: string; photoUrl: string }> {
  const formData = new FormData()
  formData.append('photo', file)

  const response = await api.post('/api/user/profile/photo', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return response.data
}

// DELETE PROFILE PHOTO
export async function deleteProfilePhoto(): Promise<{
  message: string
}> {
  const response = await api.delete('/api/user/profile/photo')
  return response.data
}
