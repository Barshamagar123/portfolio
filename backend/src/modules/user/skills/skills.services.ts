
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

// GET SKILL OPTIONS
export async function getSkillOptions(userId: string) {
  const [categories, levels] = await Promise.all([
    prisma.skill.findMany({
      where: { userId, category: { not: null } },
      select: { category: true },
      distinct: ['category'],
    }),

    prisma.skill.findMany({
      where: { userId, level: { not: null } },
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
    where: { id: skillId, userId },
  })

  if (!skill) throw new Error('SKILL_NOT_FOUND')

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
    where: { id: skillId, userId },
  })

  if (!skill) {
    throw new Error('SKILL_NOT_FOUND')
  }

  if (!file) {
    throw new Error('LOGO_FILE_REQUIRED')
  }

  // Upload the new image first.
  const uploaded = await uploadToCloudinary(
    file,
    `portfolio/skills/${userId}`
  )

  let updatedSkill

  try {
    // Save the new image details in PostgreSQL.
    updatedSkill = await prisma.skill.update({
      where: { id: skillId },
      data: {
        logoUrl: uploaded.secure_url,
        logoPublicId: uploaded.public_id,
      },
    })
  } catch (error) {
    // Clean up the new image if database saving fails.
    try {
      await deleteFromCloudinary(uploaded.public_id)
    } catch (cleanupError) {
      console.error('Cloudinary cleanup failed:', cleanupError)
    }

    throw error
  }

  // Delete the previous image in the background.
  // Do not make the user wait for this cleanup.
  if (skill.logoPublicId) {
    void deleteFromCloudinary(skill.logoPublicId).catch((error) => {
      console.error('Previous logo deletion failed:', error)
    })
  }

  return updatedSkill
}

// DELETE SKILL LOGO
export async function deleteSkillLogo(
  userId: string,
  skillId: string
) {
  const skill = await prisma.skill.findFirst({
    where: { id: skillId, userId },
  })

  if (!skill) throw new Error('SKILL_NOT_FOUND')

  if (!skill.logoPublicId) {
    throw new Error('SKILL_LOGO_NOT_FOUND')
  }

  // Delete from database first.
  const updatedSkill = await prisma.skill.update({
    where: { id: skillId },
    data: {
      logoUrl: null,
      logoPublicId: null,
    },
  })

  // Delete from Cloudinary.
  try {
    await deleteFromCloudinary(skill.logoPublicId)
  } catch (error) {
    console.error('Cloudinary logo deletion failed:', error)
  }

  return updatedSkill
}

// DELETE SKILL
export async function deleteSkill(
  userId: string,
  skillId: string
) {
  const skill = await prisma.skill.findFirst({
    where: { id: skillId, userId },
  })

  if (!skill) throw new Error('SKILL_NOT_FOUND')

  await prisma.skill.delete({
    where: { id: skillId },
  })

  if (skill.logoPublicId) {
    void deleteFromCloudinary(skill.logoPublicId).catch((error) => {
      console.error('Cloudinary cleanup failed:', error)
    })
  }

  return { message: 'Skill deleted successfully' }
}
