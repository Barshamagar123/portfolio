import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import { getDashboardData, togglePublish } from './dashboard.service'

export async function getDashboardHandler(req: AuthRequest, res: Response) {
  try {
    const data = await getDashboardData(req.user!.userId)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function publishHandler(req: AuthRequest, res: Response) {
  try {
    const result = await togglePublish(req.user!.userId, true)
    return res.json(result)
  } catch (err: any) {
    switch (err.message) {
      case 'USER_NOT_FOUND':
        return res.status(404).json({ error: 'User not found' })
      case 'MISSING_NAME':
        return res.status(400).json({ error: 'Add your full name before publishing' })
      case 'MISSING_BIO':
        return res.status(400).json({ error: 'Add a bio before publishing' })
      case 'MISSING_USERNAME':
        return res.status(400).json({ error: 'Username is required' })
      case 'MISSING_CONTENT':
        return res.status(400).json({ error: 'Add at least one skill or project before publishing' })
      default:
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

export async function unpublishHandler(req: AuthRequest, res: Response) {
  try {
    const result = await togglePublish(req.user!.userId, false)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}