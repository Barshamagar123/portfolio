import { prisma } from '../../../config/prisma'
import cloudinary from '../../../config/cloudinary'

function validateServiceInput(data: {
  title?: string
  description?: string
}) {
  if (data.title !== undefined) {
    if (!data.title.trim()) throw new Error('TITLE_REQUIRED')
    if (data.title.trim().length > 100) throw new Error('TITLE_TOO_LONG')
  }
  if (data.description !== undefined && data.description !== null) {
    if (data.description.length > 1000) throw new Error('DESCRIPTION_TOO_LONG')
  }
}

// ─────────────────────────────────────────────
// LIST
// ─────────────────────────────────────────────
export async function listServices(userId: string) {
  const services = await prisma.service.findMany({
    where: { userId },
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
  })
  return { count: services.length, services }
}

// ─────────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────────
export async function createService(
  userId: string,
  data: {
    title: string
    description?: string
    icon?: string
    iconUrl?: string
    isActive?: boolean
  }
) {
  validateServiceInput(data)

  const lastService = await prisma.service.findFirst({
    where: { userId },
    orderBy: { order: 'desc' },
    select: { order: true },
  })
  const nextOrder = (lastService?.order ?? -1) + 1

  return prisma.service.create({
    data: {
      userId,
      title: data.title.trim(),
      description: data.description?.trim() || null,
      icon: data.icon?.trim() || null,
      iconUrl: data.iconUrl?.trim() || null,
      isActive: data.isActive ?? true,
      order: nextOrder,
    },
  })
}

// ─────────────────────────────────────────────
// UPDATE
// ─────────────────────────────────────────────
export async function updateService(
  userId: string,
  serviceId: string,
  data: {
    title?: string
    description?: string
    icon?: string
    iconUrl?: string
    isActive?: boolean
  }
) {
  validateServiceInput(data)

  const service = await prisma.service.findFirst({
    where: { id: serviceId, userId },
  })
  if (!service) throw new Error('SERVICE_NOT_FOUND')

  return prisma.service.update({
    where: { id: serviceId },
    data: {
      ...(data.title !== undefined && { title: data.title.trim() }),
      ...(data.description !== undefined && {
        description: data.description?.trim() || null,
      }),
      ...(data.icon !== undefined && { icon: data.icon?.trim() || null }),
      ...(data.iconUrl !== undefined && { iconUrl: data.iconUrl?.trim() || null }),
      ...(data.isActive !== undefined && { isActive: data.isActive }),
    },
  })
}

// ─────────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────────
export async function deleteService(userId: string, serviceId: string) {
  const service = await prisma.service.findFirst({
    where: { id: serviceId, userId },
  })
  if (!service) throw new Error('SERVICE_NOT_FOUND')

  // Delete icon from Cloudinary if exists
  if (service.iconUrl) {
    const match = service.iconUrl.match(/portfolio_services\/([^.]+)/)
    if (match) {
      try {
        await cloudinary.uploader.destroy(`portfolio_services/${match[1]}`)
      } catch (err) {
        console.error('Cloudinary delete failed:', err)
      }
    }
  }

  await prisma.service.delete({ where: { id: serviceId } })
  return { message: 'Service deleted', id: serviceId }
}

// ─────────────────────────────────────────────
// UPLOAD ICON
// ─────────────────────────────────────────────
export async function uploadServiceIcon(
  userId: string,
  serviceId: string,
  fileBuffer: Buffer
) {
  const service = await prisma.service.findFirst({
    where: { id: serviceId, userId },
  })
  if (!service) throw new Error('SERVICE_NOT_FOUND')

  // Delete old icon if exists
  if (service.iconUrl) {
    const match = service.iconUrl.match(/portfolio_services\/([^.]+)/)
    if (match) {
      try {
        await cloudinary.uploader.destroy(`portfolio_services/${match[1]}`)
      } catch (err) {
        console.error('Old icon delete failed:', err)
      }
    }
  }

  // Upload new icon
  const uploadResult: any = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'portfolio_services',
        transformation: [
          { width: 200, height: 200, crop: 'fit' },
          { quality: 'auto', fetch_format: 'auto' },
        ],
      },
      (error, result) => {
        if (error) reject(error)
        else resolve(result)
      }
    )
    stream.end(fileBuffer)
  })

  if (!uploadResult?.secure_url) throw new Error('UPLOAD_FAILED')

  // Save URL
  const updated = await prisma.service.update({
    where: { id: serviceId },
    data: { iconUrl: uploadResult.secure_url },
  })

  return { iconUrl: updated.iconUrl }
}

// ─────────────────────────────────────────────
// REORDER
// ─────────────────────────────────────────────
export async function reorderServices(userId: string, orderedIds: string[]) {
  const services = await prisma.service.findMany({
    where: { userId, id: { in: orderedIds } },
    select: { id: true },
  })
  if (services.length !== orderedIds.length) throw new Error('INVALID_SERVICE_IDS')

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.service.update({ where: { id }, data: { order: index } })
    )
  )

  return { message: 'Services reordered', count: orderedIds.length }
}