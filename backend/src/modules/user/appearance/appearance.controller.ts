import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './appearance.services'

// ─────────────────────────────────────────────
// GET /api/user/appearance
// ─────────────────────────────────────────────
export async function getAppearanceHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getAppearance(req.user!.userId)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    console.error('Get appearance error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// PUT /api/user/appearance
// ─────────────────────────────────────────────
export async function updateAppearanceHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.updateAppearance(req.user!.userId, req.body)
    return res.json(data)
  } catch (err: any) {
    switch (err.message) {
      case 'USER_NOT_FOUND':
        return res.status(404).json({ error: 'User not found' })
      case 'THEME_NOT_FOUND':
        return res.status(404).json({ error: 'Theme not found' })
      case 'THEME_INACTIVE':
        return res.status(400).json({ error: 'This theme is not available' })
      case 'INVALID_COLOR':
        return res.status(400).json({ error: 'Color must be in #RRGGBB format' })
      case 'INVALID_FONT':
        return res.status(400).json({ error: 'Font is not supported' })
      default:
        console.error('Update appearance error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

// ─────────────────────────────────────────────
// GET /api/user/appearance/themes
// ─────────────────────────────────────────────
export async function listThemesHandler(_req: AuthRequest, res: Response) {
  try {
    const data = await service.listActiveThemes()
    return res.json(data)
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// DELETE /api/user/appearance/theme
// ─────────────────────────────────────────────
export async function removeThemeHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.removeTheme(req.user!.userId)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'SETTINGS_NOT_FOUND')
      return res.status(404).json({ error: 'Settings not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}