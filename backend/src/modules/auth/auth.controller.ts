import { Request, Response } from 'express'
import { AuthRequest } from '../../middleware/auth.middleware'
import { superadminLogin, userLogin, changePassword } from './auth.services'

// ─────────────────────────────────────────────
// SUPERADMIN LOGIN (existing)
// ─────────────────────────────────────────────
export async function superadminLoginHandler(req: Request, res: Response) {
  try {
    const { email, password } = req.body
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password required' })

    const result = await superadminLogin(email, password)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_CREDENTIALS')
      return res.status(401).json({ error: 'Invalid email or password' })
    if (err.message === 'NOT_SUPERADMIN')
      return res.status(403).json({ error: 'This login is for superadmin only. Use the user login page.' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// USER LOGIN (new)
// ─────────────────────────────────────────────
export async function userLoginHandler(req: Request, res: Response) {
  try {
    const { email, password } = req.body
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password required' })

    const result = await userLogin(email, password)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_CREDENTIALS')
      return res.status(401).json({ error: 'Invalid email or password' })
    if (err.message === 'NOT_USER')
      return res.status(403).json({ error: 'Superadmins must use /admin/login' })
    if (err.message.startsWith('ACCOUNT_SUSPENDED')) {
      const detail = err.message.replace('ACCOUNT_SUSPENDED:', '')
      return res.status(403).json({ error: `Account suspended: ${detail}` })
    }
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// CHANGE PASSWORD
// ─────────────────────────────────────────────
export async function changePasswordHandler(req: AuthRequest, res: Response) {
  try {
    const { currentPassword, newPassword } = req.body
    if (!currentPassword || !newPassword)
      return res.status(400).json({ error: 'Both passwords required' })

    const result = await changePassword(
      req.user!.userId,
      currentPassword,
      newPassword
    )
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'INVALID_CURRENT_PASSWORD')
      return res.status(401).json({ error: 'Current password is incorrect' })
    if (err.message === 'PASSWORD_TOO_SHORT')
      return res.status(400).json({ error: 'New password must be at least 8 characters' })
    if (err.message === 'SAME_PASSWORD')
      return res.status(400).json({ error: 'New password must be different' })
    return res.status(500).json({ error: 'Server error' })
  }
}