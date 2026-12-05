
import { prisma } from '../../../config/prisma'

export interface EducationInput {
  institution: string
  degree?: string | null
  fieldOfStudy?: string | null
  year?: string | null
  isCurrent?: boolean
  description?: string | null
}

export async function getEducations(userId: string) {
  return prisma.education.findMany({
    where: { userId },
    orderBy: [
      { order: 'asc' },
      { createdAt: 'desc' },
    ],
  })
}

export async function getEducationById(
  userId: string,
  educationId: string
) {
  return prisma.education.findFirst({
    where: {
      id: educationId,
      userId,
    },
  })
}

export async function createEducation(
  userId: string,
  data: EducationInput
) {
  return prisma.education.create({
    data: {
      userId,
      institution: data.institution,
      degree: data.degree ?? null,
      fieldOfStudy: data.fieldOfStudy ?? null,
      year: data.year ?? null,
      isCurrent: data.isCurrent ?? false,
      description: data.description ?? null,
    },
  })
}

export async function updateEducation(
  userId: string,
  educationId: string,
  data: Partial<EducationInput>
) {
  const existing = await prisma.education.findFirst({
    where: {
      id: educationId,
      userId,
    },
  })

  if (!existing) {
    return null
  }

  return prisma.education.update({
    where: { id: educationId },
    data: {
      ...(data.institution !== undefined && {
        institution: data.institution,
      }),
      ...(data.degree !== undefined && {
        degree: data.degree,
      }),
      ...(data.fieldOfStudy !== undefined && {
        fieldOfStudy: data.fieldOfStudy,
      }),
      ...(data.year !== undefined && {
        year: data.year,
      }),
      ...(data.isCurrent !== undefined && {
        isCurrent: data.isCurrent,
      }),
      ...(data.description !== undefined && {
        description: data.description,
      }),
    },
  })
}

export async function deleteEducation(
  userId: string,
  educationId: string
) {
  const existing = await prisma.education.findFirst({
    where: {
      id: educationId,
      userId,
    },
  })

  if (!existing) {
    return null
  }

  return prisma.education.delete({
    where: { id: educationId },
  })
}
