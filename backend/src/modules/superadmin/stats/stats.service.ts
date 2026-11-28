import { prisma } from '../../../config/prisma'

export async function getPlatformStats() {
  const now = new Date()
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  // Run all counts in parallel for speed
  const [
    totalUsers,
    suspendedUsers,
    publishedPortfolios,
    unpublishedPortfolios,
    newUsersThisWeek,
    newUsersThisMonth,
    totalSuperadmins,
    mustChangePasswordCount,
    permanentlySuspended,
    temporarilySuspended,
  ] = await Promise.all([
    // Total regular users (exclude superadmins)
    prisma.user.count({ where: { role: 'USER' } }),

    // Currently suspended
    prisma.user.count({ where: { role: 'USER', isSuspended: true } }),

    // Published portfolios
    prisma.user.count({ where: { role: 'USER', isPublished: true } }),

    // Unpublished portfolios (not suspended — just not live yet)
    prisma.user.count({
      where: { role: 'USER', isPublished: false, isSuspended: false },
    }),

    // New users in last 7 days
    prisma.user.count({
      where: { role: 'USER', createdAt: { gte: sevenDaysAgo } },
    }),

    // New users in last 30 days
    prisma.user.count({
      where: { role: 'USER', createdAt: { gte: thirtyDaysAgo } },
    }),

    // Total superadmins (for info)
    prisma.user.count({ where: { role: 'SUPERADMIN' } }),

    // Users who still haven't changed their temp password
    prisma.user.count({
      where: { role: 'USER', mustChangePassword: true },
    }),

    // Permanent suspensions (suspendedUntil is null)
    prisma.user.count({
      where: { role: 'USER', isSuspended: true, suspendedUntil: null },
    }),

    // Temporary suspensions (suspendedUntil is set)
    prisma.user.count({
      where: {
        role: 'USER',
        isSuspended: true,
        suspendedUntil: { not: null },
      },
    }),
  ])

  // Percentage helpers
  const publishedRate =
    totalUsers > 0 ? Math.round((publishedPortfolios / totalUsers) * 100) : 0

  return {
    // Core counts
    totalUsers,
    totalSuperadmins,

    // Portfolio status
    publishedPortfolios,
    unpublishedPortfolios,
    publishedRate: `${publishedRate}%`,

    // Suspension breakdown
    suspendedUsers,
    permanentlySuspended,
    temporarilySuspended,

    // Growth
    newUsersThisWeek,
    newUsersThisMonth,

    // Onboarding health
    mustChangePasswordCount,

    // Generated at
    generatedAt: now.toISOString(),
  }
}