import { Request, Response } from 'express'
import * as service from './public.service'

export async function getPublishedPortfolioHandler(req: Request, res: Response) {
  try {
    const data = await service.getPublishedPortfolio(req.params.username)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'PORTFOLIO_NOT_FOUND')
      return res.status(404).json({ error: 'Portfolio not found' })
    console.error('Get public portfolio error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function getPublishedProjectHandler(req: Request, res: Response) {
  try {
    const project = await service.getPublishedProject(req.params.username, req.params.slug)
    return res.json(project)
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    console.error('Get public project error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// POST /api/public/:username/inquiry
// ─────────────────────────────────────────────
export async function submitInquiryHandler(req: Request, res: Response) {
  try {
    const { username } = req.params
    const result = await service.submitInquiry(username, req.body)
    return res.status(201).json(result)
  } catch (err: any) {
    switch (err.message) {
      case 'USER_NOT_FOUND':
      case 'PORTFOLIO_NOT_PUBLISHED':
        return res.status(404).json({ error: 'Portfolio not found' })
      case 'USER_SUSPENDED':
        return res.status(403).json({ error: 'This portfolio is not available' })
      case 'NAME_REQUIRED':
        return res.status(400).json({ error: 'Name is required' })
      case 'EMAIL_REQUIRED':
        return res.status(400).json({ error: 'Email is required' })
      case 'MESSAGE_REQUIRED':
        return res.status(400).json({ error: 'Message is required' })
      case 'INVALID_EMAIL':
        return res.status(400).json({ error: 'Please enter a valid email' })
      case 'MESSAGE_TOO_SHORT':
        return res.status(400).json({ error: 'Message must be at least 10 characters' })
      case 'MESSAGE_TOO_LONG':
        return res.status(400).json({ error: 'Message must be under 2000 characters' })
      case 'NAME_TOO_LONG':
        return res.status(400).json({ error: 'Name must be under 100 characters' })
      case 'PHONE_TOO_LONG':
        return res.status(400).json({ error: 'Phone must be under 20 characters' })
      case 'PROJECT_TYPE_TOO_LONG':
        return res.status(400).json({ error: 'Project type must be under 50 characters' })
      case 'RATE_LIMITED':
        return res.status(429).json({ error: 'Too many messages. Please try again later.' })
      default:
        console.error('Submit inquiry error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
  }
}