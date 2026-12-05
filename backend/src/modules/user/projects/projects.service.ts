import { prisma } from '../../../config/prisma'
import cloudinary from '../../../config/cloudinary'

// ─────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 80)
}

async function ensureUniqueSlug(
  userId: string,
  baseSlug: string,
  excludeId?: string
): Promise<string> {
  let slug = baseSlug
  let attempt = 0
  while (true) {
    const existing = await prisma.project.findFirst({
      where: {
        userId,
        slug,
        ...(excludeId && { NOT: { id: excludeId } }),
      },
    })
    if (!existing) return slug
    attempt++
    slug = `${baseSlug}-${attempt}`
  }
}

function validateProjectInput(data: {
  title?: string
  description?: string
  fullDescription?: string
  link?: string
  githubUrl?: string
  demoUrl?: string
  docsUrl?: string
  tags?: string[]
  category?: string
}) {
  if (data.title !== undefined) {
    if (!data.title.trim()) throw new Error('TITLE_REQUIRED')
    if (data.title.trim().length > 100) throw new Error('TITLE_TOO_LONG')
  }
  if (data.description !== undefined && data.description !== null) {
    if (data.description.length > 500) throw new Error('DESCRIPTION_TOO_LONG')
  }
  if (data.fullDescription !== undefined && data.fullDescription !== null) {
    if (data.fullDescription.length > 5000) throw new Error('FULL_DESCRIPTION_TOO_LONG')
  }
  const urlFields = ['link', 'githubUrl', 'demoUrl', 'docsUrl'] as const
  for (const field of urlFields) {
    const value = data[field]
    if (value && !/^https?:\/\/.+/.test(value)) {
      throw new Error(`INVALID_${field.toUpperCase()}`)
    }
  }
  if (data.tags && data.tags.length > 15) throw new Error('TOO_MANY_TAGS')
  if (data.category && data.category.length > 30) throw new Error('CATEGORY_TOO_LONG')
}

// ─────────────────────────────────────────────
// LIST
// ─────────────────────────────────────────────
export async function listProjects(userId: string) {
  const projects = await prisma.project.findMany({
    where: { userId },
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    include: {
      galleryImages: { orderBy: { order: 'asc' } },
    },
  })
  return { count: projects.length, projects }
}

// ─────────────────────────────────────────────
// GET ONE
// ─────────────────────────────────────────────
export async function getProject(userId: string, projectId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
    include: {
      galleryImages: { orderBy: { order: 'asc' } },
    },
  })
  if (!project) throw new Error('PROJECT_NOT_FOUND')
  return project
}

// ─────────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────────
export async function createProject(
  userId: string,
  data: {
    title: string
    description?: string
    link?: string
    githubUrl?: string
    tags?: string[]
    category?: string
    isFeatured?: boolean
    isPublished?: boolean
    fullDescription?: string
    problem?: string
    solution?: string
    role?: string
    duration?: string
    clientName?: string
    demoUrl?: string
    docsUrl?: string
  }
) {
  validateProjectInput(data)

  const baseSlug = generateSlug(data.title)
  const slug = await ensureUniqueSlug(userId, baseSlug)

  const lastProject = await prisma.project.findFirst({
    where: { userId },
    orderBy: { order: 'desc' },
    select: { order: true },
  })
  const nextOrder = (lastProject?.order ?? -1) + 1

  return prisma.project.create({
    data: {
      userId,
      title: data.title.trim(),
      description: data.description?.trim() || null,
      link: data.link?.trim() || null,
      githubUrl: data.githubUrl?.trim() || null,
      tags: data.tags ?? [],
      category: data.category?.trim() || null,
      isFeatured: data.isFeatured ?? false,
      isPublished: data.isPublished ?? true,
      order: nextOrder,
      slug,
      fullDescription: data.fullDescription?.trim() || null,
      problem: data.problem?.trim() || null,
      solution: data.solution?.trim() || null,
      role: data.role?.trim() || null,
      duration: data.duration?.trim() || null,
      clientName: data.clientName?.trim() || null,
      demoUrl: data.demoUrl?.trim() || null,
      docsUrl: data.docsUrl?.trim() || null,
    },
    include: {
      galleryImages: true,
    },
  })
}

// ─────────────────────────────────────────────
// UPDATE
// ─────────────────────────────────────────────
export async function updateProject(
  userId: string,
  projectId: string,
  data: {
    title?: string
    description?: string
    link?: string
    githubUrl?: string
    tags?: string[]
    category?: string
    isFeatured?: boolean
    isPublished?: boolean
    fullDescription?: string
    problem?: string
    solution?: string
    role?: string
    duration?: string
    clientName?: string
    demoUrl?: string
    docsUrl?: string
  }
) {
  validateProjectInput(data)

  const existing = await prisma.project.findFirst({
    where: { id: projectId, userId },
  })
  if (!existing) throw new Error('PROJECT_NOT_FOUND')

  let slug = existing.slug
  if (data.title && data.title.trim() !== existing.title) {
    const baseSlug = generateSlug(data.title)
    slug = await ensureUniqueSlug(userId, baseSlug, projectId)
  }

  return prisma.project.update({
    where: { id: projectId },
    data: {
      ...(data.title !== undefined && { title: data.title.trim(), slug }),
      ...(data.description !== undefined && {
        description: data.description?.trim() || null,
      }),
      ...(data.link !== undefined && { link: data.link?.trim() || null }),
      ...(data.githubUrl !== undefined && {
        githubUrl: data.githubUrl?.trim() || null,
      }),
      ...(data.tags !== undefined && { tags: data.tags }),
      ...(data.category !== undefined && {
        category: data.category?.trim() || null,
      }),
      ...(data.isFeatured !== undefined && { isFeatured: data.isFeatured }),
      ...(data.isPublished !== undefined && { isPublished: data.isPublished }),
      ...(data.fullDescription !== undefined && {
        fullDescription: data.fullDescription?.trim() || null,
      }),
      ...(data.problem !== undefined && {
        problem: data.problem?.trim() || null,
      }),
      ...(data.solution !== undefined && {
        solution: data.solution?.trim() || null,
      }),
      ...(data.role !== undefined && { role: data.role?.trim() || null }),
      ...(data.duration !== undefined && {
        duration: data.duration?.trim() || null,
      }),
      ...(data.clientName !== undefined && {
        clientName: data.clientName?.trim() || null,
      }),
      ...(data.demoUrl !== undefined && {
        demoUrl: data.demoUrl?.trim() || null,
      }),
      ...(data.docsUrl !== undefined && {
        docsUrl: data.docsUrl?.trim() || null,
      }),
    },
    include: {
      galleryImages: { orderBy: { order: 'asc' } },
    },
  })
}

// ─────────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────────
export async function deleteProject(userId: string, projectId: string) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
    include: { galleryImages: true },
  })
  if (!project) throw new Error('PROJECT_NOT_FOUND')

  if (project.imageUrl) {
    const match = project.imageUrl.match(/portfolio_projects\/([^.]+)/)
    if (match) {
      try {
        await cloudinary.uploader.destroy(`portfolio_projects/${match[1]}`)
      } catch (err) {
        console.error('Cover delete failed:', err)
      }
    }
  }

  for (const img of project.galleryImages) {
    const match = img.url.match(/portfolio_project_gallery\/([^.]+)/)
    if (match) {
      try {
        await cloudinary.uploader.destroy(`portfolio_project_gallery/${match[1]}`)
      } catch (err) {
        console.error('Gallery delete failed:', err)
      }
    }
  }

  await prisma.project.delete({ where: { id: projectId } })
  return { message: 'Project deleted', id: projectId }
}

// ─────────────────────────────────────────────
// UPLOAD COVER
// ─────────────────────────────────────────────
export async function uploadCoverImage(
  userId: string,
  projectId: string,
  fileBuffer: Buffer
) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  })
  if (!project) throw new Error('PROJECT_NOT_FOUND')

  if (project.imageUrl) {
    const match = project.imageUrl.match(/portfolio_projects\/([^.]+)/)
    if (match) {
      try {
        await cloudinary.uploader.destroy(`portfolio_projects/${match[1]}`)
      } catch (err) {
        console.error('Old cover delete failed:', err)
      }
    }
  }

  const uploadResult: any = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'portfolio_projects',
        transformation: [
          { width: 1200, height: 750, crop: 'fill' },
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

  const updated = await prisma.project.update({
    where: { id: projectId },
    data: { imageUrl: uploadResult.secure_url },
  })

  return { imageUrl: updated.imageUrl }
}

// ─────────────────────────────────────────────
// UPLOAD GALLERY IMAGE
// ─────────────────────────────────────────────
export async function uploadGalleryImage(
  userId: string,
  projectId: string,
  fileBuffer: Buffer,
  caption?: string
) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  })
  if (!project) throw new Error('PROJECT_NOT_FOUND')

  const uploadResult: any = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'portfolio_project_gallery',
        transformation: [
          { width: 1600, height: 1000, crop: 'limit' },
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

  const lastImage = await prisma.projectImage.findFirst({
    where: { projectId },
    orderBy: { order: 'desc' },
    select: { order: true },
  })
  const nextOrder = (lastImage?.order ?? -1) + 1

  return prisma.projectImage.create({
    data: {
      projectId,
      url: uploadResult.secure_url,
      caption: caption?.trim() || null,
      order: nextOrder,
    },
  })
}

// ─────────────────────────────────────────────
// DELETE GALLERY IMAGE
// ─────────────────────────────────────────────
export async function deleteGalleryImage(
  userId: string,
  projectId: string,
  imageId: string
) {
  const project = await prisma.project.findFirst({
    where: { id: projectId, userId },
  })
  if (!project) throw new Error('PROJECT_NOT_FOUND')

  const image = await prisma.projectImage.findFirst({
    where: { id: imageId, projectId },
  })
  if (!image) throw new Error('IMAGE_NOT_FOUND')

  const match = image.url.match(/portfolio_project_gallery\/([^.]+)/)
  if (match) {
    try {
      await cloudinary.uploader.destroy(`portfolio_project_gallery/${match[1]}`)
    } catch (err) {
      console.error('Cloudinary delete failed:', err)
    }
  }

  await prisma.projectImage.delete({ where: { id: imageId } })
  return { message: 'Image deleted', id: imageId }
}

// ─────────────────────────────────────────────
// REORDER
// ─────────────────────────────────────────────
export async function reorderProjects(userId: string, orderedIds: string[]) {
  const projects = await prisma.project.findMany({
    where: { userId, id: { in: orderedIds } },
    select: { id: true },
  })
  if (projects.length !== orderedIds.length) throw new Error('INVALID_PROJECT_IDS')

  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.project.update({ where: { id }, data: { order: index } })
    )
  )

  return { message: 'Projects reordered', count: orderedIds.length }
}

// ─────────────────────────────────────────────
// SUGGESTIONS
// ─────────────────────────────────────────────
export async function getProjectSuggestions(userId: string) {
  const [skills, services, pastProjects] = await Promise.all([
    prisma.skill.findMany({ where: { userId }, select: { name: true } }),
    prisma.service.findMany({
      where: { userId, isActive: true },
      select: { title: true },
    }),
    prisma.project.findMany({
      where: { userId },
      select: { category: true, tags: true },
    }),
  ])

  const DEFAULT_CATEGORIES = [
    'Web App', 'Mobile App', 'Design', 'API', 'Open Source', 'Other',
  ]

  const tagSet = new Set<string>()
  skills.forEach((s) => tagSet.add(s.name))
  pastProjects.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))

  const categorySet = new Set<string>(DEFAULT_CATEGORIES)
  services.forEach((s) => {
    const trimmed = s.title.trim()
    if (trimmed) categorySet.add(trimmed)
  })
  pastProjects.forEach((p) => {
    if (p.category?.trim()) categorySet.add(p.category.trim())
  })

  return {
    tags: Array.from(tagSet).sort(),
    categories: Array.from(categorySet).sort(),
  }
}

// ─────────────────────────────────────────────
// PUBLIC: GET BY SLUG
// ─────────────────────────────────────────────
export async function getPublicProject(username: string, slug: string) {
  const user = await prisma.user.findUnique({ where: { username } })
  if (!user || !user.isPublished || user.isSuspended) {
    throw new Error('USER_NOT_FOUND')
  }

  const project = await prisma.project.findFirst({
    where: { userId: user.id, slug, isPublished: true },
    include: {
      galleryImages: { orderBy: { order: 'asc' } },
    },
  })
  if (!project) throw new Error('PROJECT_NOT_FOUND')

  return project
}