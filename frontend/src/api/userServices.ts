import api from './axios'

export interface Service {
  id: string
  title: string
  description: string | null
  icon: string | null
  iconUrl: string | null
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ServiceInput {
  title: string
  description?: string
  icon?: string
  iconUrl?: string
  isActive?: boolean
}

export async function listServices(): Promise<{ count: number; services: Service[] }> {
  const { data } = await api.get('/api/user/services')
  return data
}

export async function createService(input: ServiceInput): Promise<Service> {
  const { data } = await api.post('/api/user/services', input)
  return data
}

export async function updateService(id: string, input: Partial<ServiceInput>): Promise<Service> {
  const { data } = await api.put(`/api/user/services/${id}`, input)
  return data
}

export async function deleteService(id: string): Promise<{ message: string; id: string }> {
  const { data } = await api.delete(`/api/user/services/${id}`)
  return data
}

export async function uploadServiceIcon(id: string, file: File) {
  const formData = new FormData()
  formData.append('icon', file)

  const { data } = await api.post(`/api/user/services/${id}/icon`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function reorderServices(orderedIds: string[]) {
  const { data } = await api.put('/api/user/services/reorder', { orderedIds })
  return data
}