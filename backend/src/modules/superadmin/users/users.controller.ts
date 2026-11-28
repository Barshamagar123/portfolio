import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './users.service'

// ─────────────────────────────────────────────
// CREATE USER
// ─────────────────────────────────────────────
export async function createUserHandler(req: AuthRequest, res: Response) {
  try {
    const { email, fullName, username, tempPassword } = req.body
    if (!email || !fullName || !username || !tempPassword) {
      return res.status(400).json({
        error: 'All fields required: email, fullName, username, tempPassword',
      })
    }
    if (tempPassword.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' })
    }

    const user = await service.createUserByAdmin({
      email,
      fullName,
      username,
      tempPassword,
    })
    return res.status(201).json(user)
  } catch (err: any) {
    if (err.message === 'EMAIL_OR_USERNAME_TAKEN') {
      return res.status(409).json({ error: 'Email or username already taken' })
    }
    console.error('Create user error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// LIST USERS (only regular users — superadmin hidden)
// ─────────────────────────────────────────────
export async function listUsersHandler(_req: AuthRequest, res: Response) {
  try {
    const users = await service.listUsers()
    return res.json({ count: users.length, users })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// GET ONE USER
// ─────────────────────────────────────────────
export async function getUserHandler(req: AuthRequest, res: Response) {
  try {
    const user = await service.getUserById(req.params.id)
    return res.json(user)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND') {
      return res.status(404).json({ error: 'User not found' })
    }
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// UPDATE USER
// ─────────────────────────────────────────────
export async function updateUserHandler(req: AuthRequest, res: Response) {
  try {
    const user = await service.updateUser(req.params.id, req.body)
    return res.json(user)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'EMAIL_OR_USERNAME_TAKEN')
      return res.status(409).json({ error: 'Email or username already taken' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// DELETE USER
// ─────────────────────────────────────────────
export async function deleteUserHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteUser(req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'CANNOT_DELETE_SUPERADMIN')
      return res.status(403).json({ error: 'Cannot delete a superadmin' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// SUSPEND USER (reason + duration)
// ─────────────────────────────────────────────
export async function suspendUserHandler(req: AuthRequest, res: Response) {
  try {
    const { reason, durationDays } = req.body

    if (!reason)
      return res.status(400).json({ error: 'Suspension reason is required' })

    const allowedDurations = [1, 2, 5, 30, 90, 365]
    if (
      durationDays !== null &&
      durationDays !== undefined &&
      !allowedDurations.includes(durationDays)
    ) {
      return res.status(400).json({
        error: `durationDays must be null (permanent) or one of: ${allowedDurations.join(', ')}`,
      })
    }

    const result = await service.suspendUser(
      req.params.id,
      reason,
      durationDays ?? null
    )
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'CANNOT_SUSPEND_SUPERADMIN')
      return res.status(403).json({ error: 'Cannot suspend a superadmin' })
    if (err.message === 'REASON_REQUIRED')
      return res.status(400).json({ error: 'Suspension reason is required' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// UNSUSPEND USER
// ─────────────────────────────────────────────
export async function unsuspendUserHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.unsuspendUser(req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// RESET PASSWORD
// ─────────────────────────────────────────────
export async function resetPasswordHandler(req: AuthRequest, res: Response) {
  try {
    const { newTempPassword } = req.body
    if (!newTempPassword)
      return res.status(400).json({ error: 'newTempPassword required' })

    const result = await service.resetUserPassword(req.params.id, newTempPassword)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'PASSWORD_TOO_SHORT')
      return res.status(400).json({ error: 'Password must be at least 8 characters' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// RESEND INVITE
// ─────────────────────────────────────────────
export async function resendInviteHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.resendInvite(req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// IMPERSONATE
// ─────────────────────────────────────────────
export async function impersonateHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.impersonateUser(req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'CANNOT_IMPERSONATE_SUPERADMIN')
      return res.status(403).json({ error: 'Cannot impersonate a superadmin' })
    return res.status(500).json({ error: 'Server error' })
  }
}