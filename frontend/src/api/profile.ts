
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

export interface ProfileData {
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

export interface UpdateProfileData {
  fullName: string
  age?: number | null
  location?: string
  languages?: string[]
  bio: string
  phone?: string
  resumeUrl?: string | null
}

const profileApi = axios.create({
  baseURL: `${API_URL}/profile`,
})

// Attach the existing login token to requests.
// Change the storage key if your auth system uses another key.
profileApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// GET PROFILE
export async function getProfile(): Promise<ProfileData> {
  const response = await profileApi.get('/')
  return response.data
}

// UPDATE PROFILE
export async function updateProfile(
  data: UpdateProfileData
): Promise<ProfileData> {
  const response = await profileApi.put('/', data)
  return response.data
}
