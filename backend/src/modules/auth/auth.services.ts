import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../config/prisma'

// ─────────────────────────────────────────────
// SUPERADMIN LOGIN (existing)
// ─────────────────────────────────────────────
export async function superadminLogin(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) throw new Error('INVALID_CREDENTIALS')
  if (user.role !== 'SUPERADMIN') throw new Error('NOT_SUPERADMIN')

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) throw new Error('INVALID_CREDENTIALS')

  const token = jwt.sign(
    { userId: user.id, role: user.role, mustChangePassword: user.mustChangePassword },
    process.env.JWT_SECRET!,
    { expiresIn: '24h' }
  )

  return {
    token,
    role: user.role,
    mustChangePassword: user.mustChangePassword,
    email: user.email,
  }
}

// ─────────────────────────────────────────────
// USER LOGIN (new — only regular users)
// ─────────────────────────────────────────────
export async function userLogin(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) throw new Error('INVALID_CREDENTIALS')
  if (user.role !== 'USER') throw new Error('NOT_USER')

  // Check suspension
  if (user.isSuspended) {
    if (user.suspendedUntil && new Date() >= user.suspendedUntil) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          isSuspended: false,
          suspensionReason: null,
          suspendedUntil: null,
          suspendedAt: null,
        },
      })
    } else {
      const until = user.suspendedUntil
        ? ` until ${user.suspendedUntil.toDateString()}`
        : ' (permanent)'
      throw new Error(`ACCOUNT_SUSPENDED:${user.suspensionReason}${until}`)
    }
  }

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) throw new Error('INVALID_CREDENTIALS')

  const token = jwt.sign(
    { userId: user.id, role: user.role, mustChangePassword: user.mustChangePassword },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }   // users stay logged in longer
  )

  return {
    token,
    role: user.role,
    mustChangePassword: user.mustChangePassword,
    email: user.email,
    username: user.username,
  }
}

// ─────────────────────────────────────────────
// CHANGE PASSWORD (forced on first login)
// ─────────────────────────────────────────────
export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error('USER_NOT_FOUND')

  const valid = await bcrypt.compare(currentPassword, user.passwordHash)
  if (!valid) throw new Error('INVALID_CURRENT_PASSWORD')

  if (newPassword.length < 8) throw new Error('PASSWORD_TOO_SHORT')
  if (newPassword === currentPassword) throw new Error('SAME_PASSWORD')

  const passwordHash = await bcrypt.hash(newPassword, 10)

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash, mustChangePassword: false },
  })

  // Issue new token without mustChangePassword flag
  const token = jwt.sign(
    { userId: user.id, role: user.role, mustChangePassword: false },
    process.env.JWT_SECRET!,
    { expiresIn: '7d' }
  )

  return { message: 'Password changed successfully', token }
}