import api from './axios'

export interface DashboardData {
  user: {
    email: string
    username: string | null
    fullName: string | null
  }
  completion: {
    percentage: number
    checks: Record<string, boolean>
    completed: number
    total: number
  }
  status: {
    isPublished: boolean
    publicUrl: string | null
    themeName: string | null
    canPublish?: boolean
    missingForPublish?: string[]
  }
  stats: {
    skills: number
    experience: number
    education: number
    projects: number
    socialLinks: number
    unreadInquiries: number
    totalInquiries: number
    profileViews: number
  }
}

export async function fetchDashboard(): Promise<DashboardData> {
  const { data } = await api.get('/api/user/dashboard')
  return data
}

export async function publishPortfolio() {
  const { data } = await api.post('/api/user/dashboard/publish')
  return data
}

export async function unpublishPortfolio() {
  const { data } = await api.post('/api/user/dashboard/unpublish')
  return data
}