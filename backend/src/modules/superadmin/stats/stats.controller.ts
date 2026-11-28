import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import { getPlatformStats } from './stats.service'

export async function getStatsHandler(_req: AuthRequest, res: Response) {
  try {
    const stats = await getPlatformStats()
    return res.json(stats)
  } catch (err) {
    console.error('Stats error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}