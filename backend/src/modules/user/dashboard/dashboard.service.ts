import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// GET DASHBOARD DATA
// ─────────────────────────────────────────────
export async function getDashboardData(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      skills: true,
      experience: true,
      education: true,
      projects: true,
      socialLinks: true,
      settings: { include: { theme: true } },
    },
  })

  if (!user) throw new Error('USER_NOT_FOUND')

  // ─── Profile completion checks ───
  const checks = {
    profileFilled: !!(user.profile?.fullName && user.profile?.bio),
    hasSkills: user.skills.length > 0,
    hasExperience: user.experience.length > 0,
    hasEducation: user.education.length > 0,
    hasProjects: user.projects.length > 0,
    hasSocialLinks: user.socialLinks.length > 0,
    hasTheme: !!user.settings?.themeId,
    isPublished: user.isPublished,
  }

  const total = Object.keys(checks).length
  const completed = Object.values(checks).filter(Boolean).length
  const percentage = Math.round((completed / total) * 100)

  // ─── Inquiries ───
  const unreadInquiries = await prisma.inquiry.count({
    where: { userId, isRead: false },
  })
  const totalInquiries = await prisma.inquiry.count({ where: { userId } })

  // ─── Profile views (wire to real analytics later) ───
  const profileViews = 0

  // ─── Can publish? ───
  const canPublish =
    !!user.profile?.fullName &&
    !!user.profile?.bio &&
    !!user.username &&
    (user.projects.length > 0 || user.skills.length > 0)

  const missingForPublish: string[] = []
  if (!user.profile?.fullName) missingForPublish.push('Full name')
  if (!user.profile?.bio) missingForPublish.push('Bio')
  if (!user.username) missingForPublish.push('Username')
  if (user.projects.length === 0 && user.skills.length === 0) {
    missingForPublish.push('At least 1 skill or project')
  }

  return {
    user: {
      email: user.email,
      username: user.username,
      fullName: user.profile?.fullName ?? null,
    },
    completion: { percentage, checks, completed, total },
    status: {
      isPublished: user.isPublished,
      publicUrl: user.username ? `/${user.username}` : null,
      themeName: user.settings?.theme?.name ?? null,
      canPublish,
      missingForPublish,
    },
    stats: {
      skills: user.skills.length,
      experience: user.experience.length,
      education: user.education.length,
      projects: user.projects.length,
      socialLinks: user.socialLinks.length,
      unreadInquiries,
      totalInquiries,
      profileViews,
    },
  }
}

// ─────────────────────────────────────────────
// PUBLISH / UNPUBLISH
// ─────────────────────────────────────────────
export async function togglePublish(userId: string, publish: boolean) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true, projects: true, skills: true },
  })
  if (!user) throw new Error('USER_NOT_FOUND')

  if (publish) {
    if (!user.profile?.fullName) throw new Error('MISSING_NAME')
    if (!user.profile?.bio) throw new Error('MISSING_BIO')
    if (!user.username) throw new Error('MISSING_USERNAME')
    if (user.projects.length === 0 && user.skills.length === 0) {
      throw new Error('MISSING_CONTENT')
    }
  }

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { isPublished: publish },
  })

  return {
    isPublished: updated.isPublished,
    publicUrl: updated.username ? `/${updated.username}` : null,
    message: publish ? 'Portfolio published' : 'Portfolio unpublished',
  }
}