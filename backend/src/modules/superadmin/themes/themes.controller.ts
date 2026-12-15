import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './themes.service'

export async function createThemeHandler(req: AuthRequest, res: Response) {
  try {
    const { name, templateKey } = req.body
    if (!name || !templateKey)
      return res.status(400).json({ error: 'name and templateKey required' })
    const theme = await service.createTheme(req.body)
    return res.status(201).json(theme)
  } catch (err: any) {
    if (err.message === 'TEMPLATE_KEY_TAKEN')
      return res.status(409).json({ error: 'templateKey already exists' })
    if (err.message === 'UNSUPPORTED_TEMPLATE_KEY')
      return res.status(400).json({ error: 'Choose a template that has a portfolio renderer' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function listThemesHandler(_req: AuthRequest, res: Response) {
  try {
    const themes = await service.listThemes()
    return res.json({ count: themes.length, themes })
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function updateThemeHandler(req: AuthRequest, res: Response) {
  try {
    const theme = await service.updateTheme(req.params.id, req.body)
    return res.json(theme)
  } catch (err: any) {
    if (err.message === 'THEME_NOT_FOUND')
      return res.status(404).json({ error: 'Theme not found' })
    if (err.message === 'UNSUPPORTED_TEMPLATE_KEY')
      return res.status(400).json({ error: 'Choose a template that has a portfolio renderer' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function deleteThemeHandler(req: AuthRequest, res: Response) {
  try {
    const force = req.query.force === 'true'
    const result = await service.deleteTheme(req.params.id, force)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'THEME_NOT_FOUND')
      return res.status(404).json({ error: 'Theme not found' })
    if (err.message === 'CANNOT_DELETE_DEFAULT')
      return res.status(400).json({ error: 'Cannot delete default theme' })
    if (err.message === 'THEME_IN_USE')
      return res.status(409).json({ error: 'Theme is used by users. Use ?force=true to migrate them.' })
    if (err.message === 'NO_DEFAULT_THEME')
      return res.status(500).json({ error: 'No default theme to migrate to' })
    return res.status(500).json({ error: 'Server error' })
  }
}