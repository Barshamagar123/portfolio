import api from './axios'

export async function adminLogin(email: string, password: string) {
  const { data } = await api.post('/api/superadmin/login', { email, password })
  return data
}

export async function userLogin(email: string, password: string) {
  const { data } = await api.post('/api/login', { email, password })
  return data
}

export async function changePassword(currentPassword: string, newPassword: string) {
  const { data } = await api.post('/api/change-password', {
    currentPassword,
    newPassword,
  })
  return data
}