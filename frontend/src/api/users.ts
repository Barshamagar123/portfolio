import api from './axios'

export interface User {
  id: string
  email: string
  username: string
  role: 'USER' | 'SUPERADMIN'
  fullName: string | null
  isPublished: boolean
  isSuspended: boolean
  suspensionReason?: string | null
  suspendedUntil?: string | null
  mustChangePassword: boolean
  createdAt: string
}

export interface CreateUserInput {
  email: string
  fullName: string
  username: string
  tempPassword: string
}

export interface UpdateUserInput {
  email?: string
  username?: string
  fullName?: string
  role?: 'USER' | 'SUPERADMIN'
}

export interface SuspendInput {
  reason: string
  durationDays: number | null
}

// GET all users
export async function listUsers(): Promise<{ count: number; users: User[] }> {
  const { data } = await api.get('/api/superadmin/users')
  return data
}

// GET one user
export async function getUser(id: string): Promise<User> {
  const { data } = await api.get(`/api/superadmin/users/${id}`)
  return data
}

// POST create user
export async function createUser(input: CreateUserInput): Promise<User> {
  const { data } = await api.post('/api/superadmin/users', input)
  return data
}

// PUT update user
export async function updateUser(id: string, input: UpdateUserInput): Promise<User> {
  const { data } = await api.put(`/api/superadmin/users/${id}`, input)
  return data
}

// DELETE user
export async function deleteUser(id: string): Promise<{ message: string; id: string }> {
  const { data } = await api.delete(`/api/superadmin/users/${id}`)
  return data
}

// POST suspend
export async function suspendUser(id: string, input: SuspendInput) {
  const { data } = await api.post(`/api/superadmin/users/${id}/suspend`, input)
  return data
}

// POST unsuspend
export async function unsuspendUser(id: string) {
  const { data } = await api.post(`/api/superadmin/users/${id}/unsuspend`)
  return data
}

// POST reset password
export async function resetPassword(id: string, newTempPassword: string) {
  const { data } = await api.post(`/api/superadmin/users/${id}/reset-password`, {
    newTempPassword,
  })
  return data
}

// POST resend invite
export async function resendInvite(id: string) {
  const { data } = await api.post(`/api/superadmin/users/${id}/resend-invite`)
  return data
}

// POST impersonate
export async function impersonateUser(id: string) {
  const { data } = await api.post(`/api/superadmin/users/${id}/impersonate`)
  return data
}