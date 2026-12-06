import api from './axios'

export interface Inquiry {
  id: string
  name: string
  email: string
  phone: string | null
  projectType: string | null
  message: string
  isRead: boolean
  isReplied: boolean
  createdAt: string
}

export interface InquiryListResponse {
  count: number
  unreadCount: number
  totalCount: number
  inquiries: Inquiry[]
}

export interface InquiryFilters {
  isRead?: boolean
  isReplied?: boolean
}

export async function listInquiries(filters?: InquiryFilters): Promise<InquiryListResponse> {
  const params: Record<string, string> = {}
  if (filters?.isRead !== undefined) params.isRead = String(filters.isRead)
  if (filters?.isReplied !== undefined) params.isReplied = String(filters.isReplied)

  const { data } = await api.get('/api/user/inquiries', { params })
  return data
}

export async function getInquiry(id: string): Promise<Inquiry> {
  const { data } = await api.get(`/api/user/inquiries/${id}`)
  return data
}

export async function markAsRead(id: string): Promise<{ message: string }> {
  const { data } = await api.put(`/api/user/inquiries/${id}/read`)
  return data
}

export async function markAsReplied(id: string): Promise<{ message: string }> {
  const { data } = await api.put(`/api/user/inquiries/${id}/replied`)
  return data
}

export async function deleteInquiry(id: string): Promise<{ message: string; id: string }> {
  const { data } = await api.delete(`/api/user/inquiries/${id}`)
  return data
}

export async function getUnreadCount(): Promise<{ unreadCount: number }> {
  const { data } = await api.get('/api/user/inquiries/unread-count')
  return data
}