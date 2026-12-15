import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// GET PREVIEW DATA — same shape as public portfolio
// ─────────────────────────────────────────────
export async function getPreviewData(userId: string, themeOverride?: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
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
        include: {
          galleryImages: { orderBy: { order: 'asc' } },
        },
      },
      services: {
        where: { isActive: true },
        orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      },
      socialLinks: { orderBy: [{ order: 'asc' }, { createdAt: 'asc' }] },
      settings: { include: { theme: true } },
    },
  })

  if (!user) throw new Error('USER_NOT_FOUND')

  // Determine which theme to use
  let selectedTheme = user.settings?.theme ?? null
  if (themeOverride) {
    const overrideTheme = await prisma.theme.findUnique({
      where: { templateKey: themeOverride },
    })
    if (overrideTheme && overrideTheme.isActive) {
      selectedTheme = overrideTheme
    }
  }
  const themeKey = selectedTheme?.templateKey || 'minimal-light'

  return {
    // User info
    user: {
      username: user.username,
      email: user.email,
    },

    // Profile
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

    // Skills
    skills: user.skills.map((s) => ({
      id: s.id,
      name: s.name,
      level: s.level,
      category: s.category,
    })),

    // Experience
    experience: user.experience.map((e) => ({
      id: e.id,
      company: e.company,
      role: e.role,
      startDate: e.startDate,
      endDate: e.endDate,
      description: e.description,
    })),

    // Education
    education: user.education.map((e) => ({
      id: e.id,
      institution: e.institution,
      degree: e.degree,
      year: e.year,
      description: e.description,
    })),

    // Projects
    projects: user.projects.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      imageUrl: p.imageUrl,
      link: p.link,
      githubUrl: p.githubUrl,
      tags: p.tags,
      category: p.category,
      slug: p.slug,
      isFeatured: p.isFeatured,
      galleryImages: p.galleryImages.map((g) => ({
        id: g.id,
        url: g.url,
        caption: g.caption,
      })),
    })),

    // Services
    services: user.services.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description,
      iconUrl: s.iconUrl,
    })),

    // Social links
    socialLinks: user.socialLinks.map((l) => ({
      id: l.id,
      platform: l.platform,
      url: l.url,
      label: l.label,
    })),

    // Theme settings
    settings: {
      themeKey,
      themeName: selectedTheme?.name ?? 'Minimal Light',
      primaryColor: user.settings?.primaryColor ?? '#000000',
      font: user.settings?.font ?? 'Inter',
    },

    // Status
    isPublished: user.isPublished,
    isPreview: true,   // ← flag to tell frontend this is preview mode
  }
}