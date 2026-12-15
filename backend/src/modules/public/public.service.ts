import { prisma } from '../../config/prisma'

// ─────────────────────────────────────────────
// GET PUBLISHED PORTFOLIO
// ─────────────────────────────────────────────
export async function getPublishedPortfolio(username: string) {
  const [user, activeThemes] = await Promise.all([
    prisma.user.findUnique({
      where: { username },
      include: {
        profile: true,
        skills: { orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] },
        experience: {
          where: { isPublished: true },
          orderBy: { startDate: 'desc' },
        },
        education: {
          where: { isPublished: true },
          orderBy: { year: 'desc' },
        },
        projects: {
          where: { isPublished: true },
          orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
          include: { galleryImages: { orderBy: { order: 'asc' } } },
        },
        services: {
          where: { isActive: true },
          orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
        },
        socialLinks: { orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] },
        settings: { include: { theme: true } },
      },
    }),
    prisma.theme.findMany({
      where: { isActive: true },
      orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }],
    }),
  ])

  if (!user || !user.isPublished || user.isSuspended) {
    throw new Error('PORTFOLIO_NOT_FOUND')
  }

  const theme = user.settings?.theme?.isActive
    ? user.settings.theme
    : activeThemes.find((candidate) => candidate.isDefault) ?? activeThemes[0]

  return {
    user: { username: user.username, email: user.email },
    profile: {
      fullName: user.profile?.fullName ?? null,
      bio: user.profile?.bio ?? null,
      photoUrl: user.profile?.photoUrl ?? null,
      location: user.profile?.location ?? null,
      age: user.profile?.age ?? null,
      languages: user.profile?.languages ?? [],
      email: user.email,
      phone: user.profile?.phone ?? null,
      resumeUrl: user.profile?.resumeUrl ?? null,
    },
    skills: user.skills.map((skill) => ({
      id: skill.id,
      name: skill.name,
      level: skill.level,
      category: skill.category,
    })),
    experience: user.experience.map((item) => ({
      id: item.id,
      company: item.company,
      role: item.role,
      startDate: item.startDate,
      endDate: item.endDate,
      description: item.description,
    })),
    education: user.education.map((item) => ({
      id: item.id,
      institution: item.institution,
      degree: item.degree,
      year: item.year,
      description: item.description,
    })),
    projects: user.projects.map((project) => ({
      id: project.id,
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl,
      link: project.link,
      githubUrl: project.githubUrl,
      tags: project.tags,
      category: project.category,
      slug: project.slug,
      isFeatured: project.isFeatured,
      galleryImages: project.galleryImages.map((image) => ({
        id: image.id,
        url: image.url,
        caption: image.caption,
      })),
    })),
    services: user.services.map((service) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      iconUrl: service.iconUrl,
    })),
    socialLinks: user.socialLinks.map((link) => ({
      id: link.id,
      platform: link.platform,
      url: link.url,
      label: link.label,
    })),
    settings: {
      themeKey: theme?.templateKey ?? 'minimal-light',
      themeName: theme?.name ?? 'Minimal Light',
      primaryColor: user.settings?.primaryColor ?? '#171816',
      font: user.settings?.font ?? 'Inter',
    },
    isPublished: true,
    isPreview: false,
  }
}

// ─────────────────────────────────────────────
// GET PUBLISHED PROJECT
// ─────────────────────────────────────────────
export async function getPublishedProject(username: string, slug: string) {
  const project = await prisma.project.findFirst({
    where: {
      slug,
      isPublished: true,
      user: { username, isPublished: true, isSuspended: false },
    },
    include: { galleryImages: { orderBy: { order: 'asc' } } },
  })

  if (!project) throw new Error('PROJECT_NOT_FOUND')

  return {
    id: project.id,
    title: project.title,
    description: project.fullDescription ?? project.description,
    imageUrl: project.imageUrl,
    link: project.demoUrl ?? project.link,
    githubUrl: project.githubUrl,
    tags: project.tags,
    category: project.category,
    slug: project.slug,
    isFeatured: project.isFeatured,
    galleryImages: project.galleryImages.map((image) => ({
      id: image.id,
      url: image.url,
      caption: image.caption,
    })),
    problem: project.problem,
    solution: project.solution,
    role: project.role,
    duration: project.duration,
    clientName: project.clientName,
    docsUrl: project.docsUrl,
  }
}

// ─────────────────────────────────────────────
// SUBMIT INQUIRY (visitor → user)
// ─────────────────────────────────────────────
export async function submitInquiry(
  username: string,
  data: {
    name: string
    email: string
    phone?: string
    projectType?: string
    subject?: string
    message: string
  }
) {
  // 1. Find user by username
  const user = await prisma.user.findUnique({
    where: { username },
  })
  if (!user) throw new Error('USER_NOT_FOUND')
  if (!user.isPublished) throw new Error('PORTFOLIO_NOT_PUBLISHED')
  if (user.isSuspended) throw new Error('USER_SUSPENDED')

  // 2. Validate
  if (!data.name?.trim()) throw new Error('NAME_REQUIRED')
  if (!data.email?.trim()) throw new Error('EMAIL_REQUIRED')
  if (!data.message?.trim()) throw new Error('MESSAGE_REQUIRED')

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error('INVALID_EMAIL')
  }

  if (data.message.length < 10) throw new Error('MESSAGE_TOO_SHORT')
  if (data.message.length > 2000) throw new Error('MESSAGE_TOO_LONG')
  if (data.name.length > 100) throw new Error('NAME_TOO_LONG')
  if (data.phone && data.phone.length > 20) throw new Error('PHONE_TOO_LONG')
  if (data.projectType && data.projectType.length > 50) throw new Error('PROJECT_TYPE_TOO_LONG')

  // 3. Rate limit — max 3 inquiries per email per hour per user
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
  const recentCount = await prisma.inquiry.count({
    where: {
      userId: user.id,
      email: data.email.toLowerCase(),
      createdAt: { gte: oneHourAgo },
    },
  })
  if (recentCount >= 3) throw new Error('RATE_LIMITED')

  // 4. Create inquiry
  const inquiry = await prisma.inquiry.create({
    data: {
      userId: user.id,
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
      phone: data.phone?.trim() || null,
      projectType: data.projectType?.trim() || null,
      message: data.message.trim(),
    },
  })

  // 5. TODO: send email notification to user
  console.log(
    `📬 New inquiry for ${user.email} from ${data.name} <${data.email}>` +
      (data.phone ? ` · ${data.phone}` : '')
  )

  return {
    id: inquiry.id,
    message: 'Inquiry sent successfully',
  }
}