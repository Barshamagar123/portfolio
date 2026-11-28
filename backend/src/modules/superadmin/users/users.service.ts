import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// CREATE USER
// ─────────────────────────────────────────────
export async function createUserByAdmin(data: {
  email: string
  fullName: string
  username: string
  tempPassword: string
}) {
  const existing = await prisma.user.findFirst({
    where: { OR: [{ email: data.email }, { username: data.username }] },
  })
  if (existing) throw new Error('EMAIL_OR_USERNAME_TAKEN')

  const passwordHash = await bcrypt.hash(data.tempPassword, 10)

  const user = await prisma.user.create({
    data: {
      email: data.email,
      username: data.username,
      passwordHash,
      role: 'USER',
      mustChangePassword: true,
      profile: { create: { fullName: data.fullName } },
    },
    include: { profile: true },
  })

  console.log('📧 Credentials for', data.email, ':', data.tempPassword)

  return {
    id: user.id,
    email: user.email,
    username: user.username,
    fullName: user.profile?.fullName,
    role: user.role,
    mustChangePassword: user.mustChangePassword,
  }
}

// ─────────────────────────────────────────────
// LIST ALL USERS — only USER role (hides superadmins)
// ─────────────────────────────────────────────
export async function listUsers() {
  const users = await prisma.user.findMany({
    where: { role: 'USER' }, // ← only regular users
    orderBy: { createdAt: 'desc' },
    include: { profile: true },
  })

  return users.map((u) => ({
    id: u.id,
    email: u.email,
    username: u.username,
    role: u.role,
    fullName: u.profile?.fullName ?? null,
    isPublished: u.isPublished,
    isSuspended: u.isSuspended,
    suspensionReason: u.suspensionReason,
    suspendedUntil: u.suspendedUntil,
    mustChangePassword: u.mustChangePassword,
    createdAt: u.createdAt,
  }))
}

// ─────────────────────────────────────────────
// VIEW ONE USER
// ─────────────────────────────────────────────
export async function getUserById(id: string) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { profile: true },
  })
  if (!user) throw new Error('USER_NOT_FOUND')

  return {
    id: user.id,
    email: user.email,
    username: user.username,
    role: user.role,
    fullName: user.profile?.fullName ?? null,
    bio: user.profile?.bio ?? null,
    isPublished: user.isPublished,
    isSuspended: user.isSuspended,
    suspensionReason: user.suspensionReason,
    suspendedUntil: user.suspendedUntil,
    mustChangePassword: user.mustChangePassword,
    createdAt: user.createdAt,
  }
}

// ─────────────────────────────────────────────
// EDIT USER
// ─────────────────────────────────────────────
export async function updateUser(
  id: string,
  data: {
    email?: string
    username?: string
    fullName?: string
    role?: 'USER' | 'SUPERADMIN'
  }
) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')

  // Prevent duplicate email/username
  if (data.email || data.username) {
    const conflict = await prisma.user.findFirst({
      where: {
        OR: [
          data.email ? { email: data.email } : {},
          data.username ? { username: data.username } : {},
        ].filter((o) => Object.keys(o).length > 0),
        NOT: { id },
      },
    })
    if (conflict) throw new Error('EMAIL_OR_USERNAME_TAKEN')
  }

  const updated = await prisma.user.update({
    where: { id },
    data: {
      ...(data.email && { email: data.email }),
      ...(data.username && { username: data.username }),
      ...(data.role && { role: data.role }),
      ...(data.fullName && {
        profile: { update: { fullName: data.fullName } },
      }),
    },
    include: { profile: true },
  })

  return {
    id: updated.id,
    email: updated.email,
    username: updated.username,
    role: updated.role,
    fullName: updated.profile?.fullName ?? null,
  }
}

// ─────────────────────────────────────────────
// DELETE USER
// ─────────────────────────────────────────────
export async function deleteUser(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')
  if (user.role === 'SUPERADMIN') throw new Error('CANNOT_DELETE_SUPERADMIN')

  await prisma.user.delete({ where: { id } })
  return { message: 'User deleted successfully', id }
}

// ─────────────────────────────────────────────
// SUSPEND USER — with reason + duration
// ─────────────────────────────────────────────
export async function suspendUser(
  id: string,
  reason: string,
  durationDays: number | null // null = permanent
) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')
  if (user.role === 'SUPERADMIN') throw new Error('CANNOT_SUSPEND_SUPERADMIN')
  if (!reason || reason.trim().length < 3) throw new Error('REASON_REQUIRED')

  const suspendedUntil = durationDays
    ? new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000)
    : null

  const updated = await prisma.user.update({
    where: { id },
    data: {
      isSuspended: true,
      suspensionReason: reason,
      suspendedUntil,
      suspendedAt: new Date(),
    },
  })

  return {
    id: updated.id,
    email: updated.email,
    isSuspended: updated.isSuspended,
    suspensionReason: updated.suspensionReason,
    suspendedUntil: updated.suspendedUntil,
    message: durationDays
      ? `User suspended for ${durationDays} day(s)`
      : 'User suspended permanently',
  }
}

// ─────────────────────────────────────────────
// UNSUSPEND USER
// ─────────────────────────────────────────────
export async function unsuspendUser(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')

  const updated = await prisma.user.update({
    where: { id },
    data: {
      isSuspended: false,
      suspensionReason: null,
      suspendedUntil: null,
      suspendedAt: null,
    },
  })

  return {
    id: updated.id,
    email: updated.email,
    isSuspended: updated.isSuspended,
    message: 'User unsuspended',
  }
}

// ─────────────────────────────────────────────
// AUTO-UNSUSPEND IF EXPIRED (used in auth login)
// ─────────────────────────────────────────────
export async function autoUnsuspendIfExpired(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) return null
  if (!user.isSuspended) return user
  if (!user.suspendedUntil) return user // permanent — no auto-lift

  if (new Date() >= user.suspendedUntil) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        isSuspended: false,
        suspensionReason: null,
        suspendedUntil: null,
        suspendedAt: null,
      },
    })
  }
  return user
}

// ─────────────────────────────────────────────
// RESET PASSWORD (superadmin sets new temp password)
// ─────────────────────────────────────────────
export async function resetUserPassword(id: string, newTempPassword: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')

  if (newTempPassword.length < 8) throw new Error('PASSWORD_TOO_SHORT')

  const passwordHash = await bcrypt.hash(newTempPassword, 10)

  await prisma.user.update({
    where: { id },
    data: { passwordHash, mustChangePassword: true },
  })

  console.log('🔑 New password for', user.email, ':', newTempPassword)

  return {
    id: user.id,
    email: user.email,
    message: 'Password reset. User must change on next login.',
  }
}

// ─────────────────────────────────────────────
// RESEND INVITE (resend credentials — same as reset for now)
// ─────────────────────────────────────────────
export async function resendInvite(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')

  const newTempPassword = Math.random().toString(36).slice(-10) + 'A1!'
  const passwordHash = await bcrypt.hash(newTempPassword, 10)

  await prisma.user.update({
    where: { id },
    data: { passwordHash, mustChangePassword: true },
  })

  console.log('📧 Invite resent to', user.email, '— new password:', newTempPassword)

  return {
    id: user.id,
    email: user.email,
    message: 'Invite resent with new credentials',
  }
}

// ─────────────────────────────────────────────
// IMPERSONATE USER (superadmin logs in as them)
// ─────────────────────────────────────────────
export async function impersonateUser(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new Error('USER_NOT_FOUND')
  if (user.role === 'SUPERADMIN') throw new Error('CANNOT_IMPERSONATE_SUPERADMIN')

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
      mustChangePassword: false,
      impersonatedBy: 'SUPERADMIN',
    },
    process.env.JWT_SECRET!,
    { expiresIn: '1h' }
  )

  return {
    token,
    userId: user.id,
    email: user.email,
    message: 'Impersonation token issued (valid 1 hour)',
  }
}