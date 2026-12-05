
import { prisma } from '../../../config/prisma'

// ============================================
// TYPES
// ============================================

export interface ExperiencePayload {
  company: string
  role: string
  startDate?: string | null
  endDate?: string | null
  description?: string | null
  isCurrent?: boolean
}

export interface UpdateExperiencePayload {
  company?: string
  role?: string
  startDate?: string | null
  endDate?: string | null
  description?: string | null
  isCurrent?: boolean
  order?: number
  isPublished?: boolean
}

// ============================================
// DATE HELPERS
// ============================================

function parseDate(
  value: string | null | undefined
): Date | null {
  if (value === undefined || value === null || value === '') {
    return null
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    throw new Error('INVALID_DATE')
  }

  return date
}

function validateDateRange(
  startDate: Date | null,
  endDate: Date | null
) {
  if (startDate && endDate && endDate < startDate) {
    throw new Error('INVALID_DATE_RANGE')
  }
}

// ============================================
// GET ALL EXPERIENCES
// ============================================

export async function getExperiences(userId: string) {
  return prisma.experience.findMany({
    where: {
      userId,
    },
    orderBy: [
      { order: 'asc' },
      { createdAt: 'desc' },
    ],
  })
}

// ============================================
// GET SINGLE EXPERIENCE
// ============================================

export async function getExperienceById(
  userId: string,
  experienceId: string
) {
  const experience = await prisma.experience.findFirst({
    where: {
      id: experienceId,
      userId,
    },
  })

  if (!experience) {
    throw new Error('EXPERIENCE_NOT_FOUND')
  }

  return experience
}

// ============================================
// CREATE EXPERIENCE
// ============================================

export async function createExperience(
  userId: string,
  payload: ExperiencePayload
) {
  const company = payload.company?.trim()
  const role = payload.role?.trim()

  if (!company) {
    throw new Error('COMPANY_REQUIRED')
  }

  if (!role) {
    throw new Error('ROLE_REQUIRED')
  }

  const isCurrent = payload.isCurrent ?? false

  const startDate = parseDate(payload.startDate)
  const endDate = isCurrent
    ? null
    : parseDate(payload.endDate)

  validateDateRange(startDate, endDate)

  const lastExperience = await prisma.experience.findFirst({
    where: { userId },
    orderBy: { order: 'desc' },
    select: { order: true },
  })

  const nextOrder = lastExperience
    ? lastExperience.order + 1
    : 0

  return prisma.experience.create({
    data: {
      userId,
      company,
      role,
      startDate,
      endDate,
      description: payload.description?.trim() || null,
      isCurrent,
      order: nextOrder,
      isPublished: true,
    },
  })
}

// ============================================
// UPDATE EXPERIENCE
// ============================================

export async function updateExperience(
  userId: string,
  experienceId: string,
  payload: UpdateExperiencePayload
) {
  const existingExperience = await prisma.experience.findFirst({
    where: {
      id: experienceId,
      userId,
    },
  })

  if (!existingExperience) {
    throw new Error('EXPERIENCE_NOT_FOUND')
  }

  const company =
    payload.company !== undefined
      ? payload.company.trim()
      : existingExperience.company

  const role =
    payload.role !== undefined
      ? payload.role.trim()
      : existingExperience.role

  if (!company) {
    throw new Error('COMPANY_REQUIRED')
  }

  if (!role) {
    throw new Error('ROLE_REQUIRED')
  }

  const isCurrent =
    payload.isCurrent ?? existingExperience.isCurrent

  const startDate =
    payload.startDate !== undefined
      ? parseDate(payload.startDate)
      : existingExperience.startDate

  const endDate = isCurrent
    ? null
    : payload.endDate !== undefined
      ? parseDate(payload.endDate)
      : existingExperience.endDate

  validateDateRange(startDate, endDate)

  return prisma.experience.update({
    where: {
      id: experienceId,
    },
    data: {
      company,
      role,
      startDate,
      endDate,
      isCurrent,

      ...(payload.description !== undefined && {
        description: payload.description?.trim() || null,
      }),

      ...(payload.order !== undefined && {
        order: payload.order,
      }),

      ...(payload.isPublished !== undefined && {
        isPublished: payload.isPublished,
      }),
    },
  })
}

// ============================================
// DELETE EXPERIENCE
// ============================================

export async function deleteExperience(
  userId: string,
  experienceId: string
) {
  const experience = await prisma.experience.findFirst({
    where: {
      id: experienceId,
      userId,
    },
  })

  if (!experience) {
    throw new Error('EXPERIENCE_NOT_FOUND')
  }

  return prisma.experience.delete({
    where: {
      id: experienceId,
    },
  })
}
