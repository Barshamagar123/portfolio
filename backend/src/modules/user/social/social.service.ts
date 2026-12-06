import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// Supported platforms (suggested, not enforced)
// ─────────────────────────────────────────────
export const POPULAR_PLATFORMS = [
  'GitHub',
  'LinkedIn',
  'Twitter',
  'Instagram',
  'YouTube',
  'Dribbble',
  'Behance',
  'Dev.to',
  'Medium',
  'Stack Overflow',
  'Facebook',
  'TikTok',
  'Threads',
  'Mastodon',
  'Bluesky',
] as const

// ─────────────────────────────────────────────
// Validation
// ─────────────────────────────────────────────
function validateSocialLink(data: {
  platform?: string
  url?: string
  label?: string
}) {
  if (data.platform !== undefined) {
    if (!data.platform.trim()) throw new Error('PLATFORM_REQUIRED')
    if (data.platform.trim().length > 50) throw new Error('PLATFORM_TOO_LONG')
  }
  if (data.url !== undefined) {
    if (!data.url.trim()) throw new Error('URL_REQUIRED')
    if (!/^https?:\/\/.+/.test(data.url)) throw new Error('INVALID_URL')
    if (data.url.length > 500) throw new Error('URL_TOO_LONG')
  }
  if (data.label !== undefined && data.label !== null) {
    if (data.label.length > 50) throw new Error('LABEL_TOO_LONG')
  }
}

// ─────────────────────────────────────────────
// LIST
// ─────────────────────────────────────────────
export async function listSocialLinks(userId: string) {
  const links = await prisma.socialLink.findMany({
    where: { userId },
    orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
  })
  return {
    count: links.length,
    links: links.map((l) => ({
      id: l.id,
      platform: l.platform,
      url: l.url,
      label: l.label,
      order: l.order,
      createdAt: l.createdAt,
      updatedAt: l.updatedAt,
    })),
  }
}

// ─────────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────────
export async function createSocialLink(
  userId: string,
  data: {
    platform: string
    url: string
    label?: string
  }
) {
  validateSocialLink(data)

  // Check for duplicate platform
  const existing = await prisma.socialLink.findFirst({
    where: {
      userId,
      platform: { equals: data.platform.trim(), mode: 'insensitive' },
    },
  })
  if (existing) throw new Error('PLATFORM_ALREADY_EXISTS')

  // Determine order (append at end)
  const lastLink = await prisma.socialLink.findFirst({
    where: { userId },
    orderBy: { order: 'desc' },
    select: { order: true },
  })
  const nextOrder = (lastLink?.order ?? -1) + 1

  return prisma.socialLink.create({
    data: {
      userId,
      platform: data.platform.trim(),
      url: data.url.trim(),
      label: data.label?.trim() || null,
      order: nextOrder,
    },
  })
}

// ─────────────────────────────────────────────
// UPDATE
// ─────────────────────────────────────────────
export async function updateSocialLink(
  userId: string,
  linkId: string,
  data: {
    platform?: string
    url?: string
    label?: string
  }
) {
  validateSocialLink(data)

  const link = await prisma.socialLink.findFirst({
    where: { id: linkId, userId },
  })
  if (!link) throw new Error('LINK_NOT_FOUND')

  // If changing platform, check for duplicate
  if (data.platform && data.platform.trim().toLowerCase() !== link.platform.toLowerCase()) {
    const duplicate = await prisma.socialLink.findFirst({
      where: {
        userId,
        platform: { equals: data.platform.trim(), mode: 'insensitive' },
        NOT: { id: linkId },
      },
    })
    if (duplicate) throw new Error('PLATFORM_ALREADY_EXISTS')
  }

  return prisma.socialLink.update({
    where: { id: linkId },
    data: {
      ...(data.platform !== undefined && { platform: data.platform.trim() }),
      ...(data.url !== undefined && { url: data.url.trim() }),
      ...(data.label !== undefined && { label: data.label?.trim() || null }),
    },
  })
}

// ─────────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────────
export async function deleteSocialLink(userId: string, linkId: string) {
  const link = await prisma.socialLink.findFirst({
    where: { id: linkId, userId },
  })
  if (!link) throw new Error('LINK_NOT_FOUND')

  await prisma.socialLink.delete({ where: { id: linkId } })
  return { message: 'Social link deleted', id: linkId }
}

// ─────────────────────────────────────────────
// REORDER
// ─────────────────────────────────────────────
export async function reorderSocialLinks(userId: string, orderedIds: string[]) {
  const links = await prisma.socialLink.findMany({
    where: { userId, id: { in: orderedIds } },
    select: { id: true },
  })
  if (links.length !== orderedIds.length) throw new Error('INVALID_LINK_IDS')

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.socialLink.update({ where: { id }, data: { order: index } })
    )
  )

  return { message: 'Social links reordered', count: orderedIds.length }
}

// ─────────────────────────────────────────────
// SUGGESTIONS — which platforms user hasn't added yet
// ─────────────────────────────────────────────
export async function getPlatformSuggestions(userId: string) {
  const existing = await prisma.socialLink.findMany({
    where: { userId },
    select: { platform: true },
  })
  const existingLower = new Set(existing.map((e) => e.platform.toLowerCase()))

  return {
    platforms: POPULAR_PLATFORMS.filter(
      (p) => !existingLower.has(p.toLowerCase())
    ),
  }
}