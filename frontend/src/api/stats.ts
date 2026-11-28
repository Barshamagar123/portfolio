import api from './axios'

export interface PlatformStats {
  totalUsers: number
  totalSuperadmins: number
  publishedPortfolios: number
  unpublishedPortfolios: number
  publishedRate: string
  suspendedUsers: number
  permanentlySuspended: number
  temporarilySuspended: number
  newUsersThisWeek: number
  newUsersThisMonth: number
  mustChangePasswordCount: number
  generatedAt: string
}

export async function fetchPlatformStats(): Promise<PlatformStats> {
  const { data } = await api.get<PlatformStats>('/api/superadmin/stats')
  return data
}