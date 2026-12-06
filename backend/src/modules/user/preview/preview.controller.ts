import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './preview.service'

export async function getPreviewHandler(req: AuthRequest, res: Response) {
  try {
    const themeOverride = req.query.theme as string | undefined
    const data = await service.getPreviewData(req.user!.userId, themeOverride)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    console.error('Preview error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}