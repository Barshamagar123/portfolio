import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function normalizeLabel(value: string | null | undefined): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1)
}

function validateSkillInput(data: { name?: string; level?: string; category?: string }) {
  if (data.name !== undefined) {
    if (!data.name.trim()) throw new Error('NAME_REQUIRED')
    if (data.name.trim().length > 50) throw new Error('NAME_TOO_LONG')
  }
  if (data.level !== undefined && data.level !== null) {
    if (data.level.trim().length > 30) throw new Error('LEVEL_TOO_LONG')
  }
  if (data.category !== undefined && data.category !== null) {
    if (data.category.trim().length > 30) throw new Error('CATEGORY_TOO_LONG')
  }
}

// ─────────────────────────────────────────────
// LIST ALL SKILLS
// ─────────────────────────────────────────────
export async function listSkills(userId: string) {
  const skills = await prisma.skill.findMany({
    where: { userId },
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
  })

  return {
    count: skills.length,
    skills: skills.map((s) => ({
      id: s.id,
      name: s.name,
      level: s.level,
      category: s.category,
      order: s.order,
      createdAt: s.createdAt,
      updatedAt: s.updatedAt,
    })),
  }
}

// ─────────────────────────────────────────────
// GET ONE SKILL
// ─────────────────────────────────────────────
export async function getSkill(userId: string, skillId: string) {
  const skill = await prisma.skill.findFirst({
    where: { id: skillId, userId },
  })
  if (!skill) throw new Error('SKILL_NOT_FOUND')
  return skill
}

// ─────────────────────────────────────────────
// CREATE SKILL
// ─────────────────────────────────────────────
export async function createSkill(
  userId: string,
  data: { name: string; level?: string; category?: string }
) {
  validateSkillInput(data)

  const name = data.name.trim()

  // Check for duplicate (case-insensitive)
  const existing = await prisma.skill.findFirst({
    where: {
      userId,
      name: { equals: name, mode: 'insensitive' },
    },
  })
  if (existing) throw new Error('DUPLICATE_SKILL')

  // Determine order (append at end)
  const lastSkill = await prisma.skill.findFirst({
    where: { userId },
    orderBy: { order: 'desc' },
    select: { order: true },
  })
  const nextOrder = (lastSkill?.order ?? -1) + 1

  const skill = await prisma.skill.create({
    data: {
      userId,
      name,
      level: normalizeLabel(data.level),
      category: normalizeLabel(data.category),
      order: nextOrder,
    },
  })

  return {
    id: skill.id,
    name: skill.name,
    level: skill.level,
    category: skill.category,
    order: skill.order,
    createdAt: skill.createdAt,
    updatedAt: skill.updatedAt,
  }
}

// ─────────────────────────────────────────────
// UPDATE SKILL
// ─────────────────────────────────────────────
export async function updateSkill(
  userId: string,
  skillId: string,
  data: { name?: string; level?: string; category?: string }
) {
  validateSkillInput(data)

  const skill = await prisma.skill.findFirst({
    where: { id: skillId, userId },
  })
  if (!skill) throw new Error('SKILL_NOT_FOUND')

  // If renaming, check for duplicates
  if (data.name !== undefined) {
    const trimmed = data.name.trim()
    if (trimmed.toLowerCase() !== skill.name.toLowerCase()) {
      const duplicate = await prisma.skill.findFirst({
        where: {
          userId,
          name: { equals: trimmed, mode: 'insensitive' },
          NOT: { id: skillId },
        },
      })
      if (duplicate) throw new Error('DUPLICATE_SKILL')
    }
  }

  const updated = await prisma.skill.update({
    where: { id: skillId },
    data: {
      ...(data.name !== undefined && { name: data.name.trim() }),
      ...(data.level !== undefined && { level: normalizeLabel(data.level) }),
      ...(data.category !== undefined && { category: normalizeLabel(data.category) }),
    },
  })

  return {
    id: updated.id,
    name: updated.name,
    level: updated.level,
    category: updated.category,
    order: updated.order,
    createdAt: updated.createdAt,
    updatedAt: updated.updatedAt,
  }
}

// ─────────────────────────────────────────────
// DELETE SKILL
// ─────────────────────────────────────────────
export async function deleteSkill(userId: string, skillId: string) {
  const skill = await prisma.skill.findFirst({
    where: { id: skillId, userId },
  })
  if (!skill) throw new Error('SKILL_NOT_FOUND')

  await prisma.skill.delete({ where: { id: skillId } })
  return { message: 'Skill deleted', id: skillId }
}

// ─────────────────────────────────────────────
// REORDER SKILLS
// ─────────────────────────────────────────────
export async function reorderSkills(userId: string, orderedIds: string[]) {
  // Verify all IDs belong to this user
  const skills = await prisma.skill.findMany({
    where: { userId, id: { in: orderedIds } },
    select: { id: true },
  })
  if (skills.length !== orderedIds.length) throw new Error('INVALID_SKILL_IDS')

  // Update order in a transaction
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.skill.update({
        where: { id },
        data: { order: index },
      })
    )
  )

  return { message: 'Skills reordered', count: orderedIds.length }
}

// ─────────────────────────────────────────────
// DYNAMIC SUGGESTIONS
// ─────────────────────────────────────────────
export async function getUserCategories(userId: string) {
  const rows = await prisma.skill.findMany({
    where: { userId, category: { not: null } },
    select: { category: true },
    distinct: ['category'],
    orderBy: { category: 'asc' },
  })
  return rows.map((r) => r.category).filter((c): c is string => !!c)
}

export async function getUserLevels(userId: string) {
  const rows = await prisma.skill.findMany({
    where: { userId, level: { not: null } },
    select: { level: true },
    distinct: ['level'],
    orderBy: { level: 'asc' },
  })
  return rows.map((r) => r.level).filter((l): l is string => !!l)
}