import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './social.service'

// ─────────────────────────────────────────────
// LIST
// ─────────────────────────────────────────────
export async function listHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.listSocialLinks(req.user!.userId)
    return res.json(data)
  } catch (err) {
    console.error('List social links error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────────
export async function createHandler(req: AuthRequest, res: Response) {
  try {
    const { platform, url, label } = req.body
    if (!platform?.trim()) {
      return res.status(400).json({ error: 'Platform is required' })
    }
    if (!url?.trim()) {
      return res.status(400).json({ error: 'URL is required' })
    }

    const result = await service.createSocialLink(req.user!.userId, {
      platform,
      url,
      label,
    })
    return res.status(201).json(result)
  } catch (err: any) {
    switch (err.message) {
      case 'PLATFORM_REQUIRED':
        return res.status(400).json({ error: 'Platform is required' })
      case 'URL_REQUIRED':
        return res.status(400).json({ error: 'URL is required' })
      case 'PLATFORM_TOO_LONG':
        return res.status(400).json({ error: 'Platform must be 50 characters or less' })
      case 'URL_TOO_LONG':
        return res.status(400).json({ error: 'URL must be 500 characters or less' })
      case 'LABEL_TOO_LONG':
        return res.status(400).json({ error: 'Label must be 50 characters or less' })
      case 'INVALID_URL':
        return res.status(400).json({ error: 'URL must start with http:// or https://' })
      case 'PLATFORM_ALREADY_EXISTS':
        return res.status(409).json({ error: 'You already have a link for this platform' })
      default:
        console.error('Create social link error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

// ─────────────────────────────────────────────
// UPDATE
// ─────────────────────────────────────────────
export async function updateHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.updateSocialLink(
      req.user!.userId,
      req.params.id,
      req.body
    )
    return res.json(result)
  } catch (err: any) {
    switch (err.message) {
      case 'LINK_NOT_FOUND':
        return res.status(404).json({ error: 'Social link not found' })
      case 'PLATFORM_ALREADY_EXISTS':
        return res.status(409).json({ error: 'You already have a link for this platform' })
      case 'INVALID_URL':
        return res.status(400).json({ error: 'URL must start with http:// or https://' })
      default:
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

// ─────────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────────
export async function deleteHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteSocialLink(req.user!.userId, req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'LINK_NOT_FOUND')
      return res.status(404).json({ error: 'Social link not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// REORDER
// ─────────────────────────────────────────────
export async function reorderHandler(req: AuthRequest, res: Response) {
  try {
    const { orderedIds } = req.body
    if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
      return res.status(400).json({ error: 'orderedIds array is required' })
    }
    const result = await service.reorderSocialLinks(req.user!.userId, orderedIds)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_LINK_IDS')
      return res.status(400).json({ error: 'Invalid link IDs' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// SUGGESTIONS
// ─────────────────────────────────────────────
export async function suggestionsHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getPlatformSuggestions(req.user!.userId)
    return res.json(data)
  } catch {
    return res.status(500).json({ error: 'Server error' })
  }
}