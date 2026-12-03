import { prisma } from '../../../config/prisma'
import {
  uploadToCloudinary,
  deleteFromCloudinary,
} from '../../../utils/cloudinary-upload'

// GET ALL SKILLS
export async function getSkills(userId: string) {
  return prisma.skill.findMany({
    where: { userId },
    orderBy: { order: 'asc' },
  })
}

// GET DYNAMIC CATEGORIES AND LEVELS
export async function getSkillOptions(userId: string) {
  const [categories, levels] = await Promise.all([
    prisma.skill.findMany({
      where: {
        userId,
        category: { not: null },
      },
      select: { category: true },
      distinct: ['category'],
    }),

    prisma.skill.findMany({
      where: {
        userId,
        level: { not: null },
      },
      select: { level: true },
      distinct: ['level'],
    }),
  ])

  return {
    categories: categories
      .map((item) => item.category)
      .filter((value): value is string => Boolean(value)),

    levels: levels
      .map((item) => item.level)
      .filter((value): value is string => Boolean(value)),
  }
}

// CREATE SKILL
export async function createSkill(
  userId: string,
  data: {
    name: string
    category?: string | null
    level?: string | null
  }
) {
  return prisma.skill.create({
    data: {
      userId,
      name: data.name.trim(),
      category: data.category?.trim() || null,
      level: data.level?.trim() || null,
    },
  })
}

// UPDATE SKILL
export async function updateSkill(
  userId: string,
  skillId: string,
  data: {
    name?: string
    category?: string | null
    level?: string | null
  }
) {
  const skill = await prisma.skill.findFirst({
    where: {
      id: skillId,
      userId,
    },
  })

  if (!skill) {
    throw new Error('SKILL_NOT_FOUND')
  }

  return prisma.skill.update({
    where: { id: skillId },
    data: {
      ...(data.name !== undefined && {
        name: data.name.trim(),
      }),

      ...(data.category !== undefined && {
        category: data.category?.trim() || null,
      }),

      ...(data.level !== undefined && {
        level: data.level?.trim() || null,
      }),
    },
  })
}

// UPLOAD OR REPLACE SKILL LOGO
export async function uploadSkillLogo(
  userId: string,
  skillId: string,
  file: Express.Multer.File
) {
  const skill = await prisma.skill.findFirst({
    where: {
      id: skillId,
      userId,
    },
  })

  if (!skill) {
    throw new Error('SKILL_NOT_FOUND')
  }

  const uploaded = await uploadToCloudinary(
    file,
    `portfolio/skills/${userId}`
  )

  try {
    const updatedSkill = await prisma.skill.update({
      where: { id: skillId },
      data: {
        logoUrl: uploaded.secure_url,
        logoPublicId: uploaded.public_id,
      },
    })

    // Delete old logo only after the database has been updated.
    if (skill.logoPublicId) {
      try {
        await deleteFromCloudinary(skill.logoPublicId)
      } catch (error) {
        console.error('Failed to delete previous skill logo:', error)
      }
    }

    return updatedSkill
  } catch (error) {
    // Avoid leaving a newly uploaded image behind if the database update fails.
    try {
      await deleteFromCloudinary(uploaded.public_id)
    } catch (deleteError) {
      console.error('Failed to clean up uploaded logo:', deleteError)
    }

    throw error
  }
}

// DELETE SKILL LOGO
export async function deleteSkillLogo(
  userId: string,
  skillId: string
) {
  const skill = await prisma.skill.findFirst({
    where: {
      id: skillId,
      userId,
    },
  })

  if (!skill) {
    throw new Error('SKILL_NOT_FOUND')
  }

  if (!skill.logoPublicId) {
    throw new Error('SKILL_LOGO_NOT_FOUND')
  }

  await prisma.skill.update({
    where: { id: skillId },
    data: {
      logoUrl: null,
      logoPublicId: null,
    },
  })

  try {
    await deleteFromCloudinary(skill.logoPublicId)
  } catch (error) {
    console.error('Failed to delete Cloudinary skill logo:', error)
    throw new Error('SKILL_LOGO_DELETE_FAILED')
  }

  return { message: 'Skill logo deleted successfully' }
}

// DELETE SKILL
export async function deleteSkill(
  userId: string,
  skillId: string
) {
  const skill = await prisma.skill.findFirst({
    where: {
      id: skillId,
      userId,
    },
  })

  if (!skill) {
    throw new Error('SKILL_NOT_FOUND')
  }

  // Delete the database record first.
  await prisma.skill.delete({
    where: { id: skillId },
  })

  // Then delete its Cloudinary image if one exists.
  if (skill.logoPublicId) {
    try {
      await deleteFromCloudinary(skill.logoPublicId)
    } catch (error) {
      console.error('Failed to delete skill logo from Cloudinary:', error)
    }
  }

  return { message: 'Skill deleted successfully' }
}