import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './services.service'

export async function listHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.listServices(req.user!.userId)
    return res.json(data)
  } catch {
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function createHandler(req: AuthRequest, res: Response) {
  try {
    const { title, description, icon, iconUrl, isActive } = req.body
    if (!title?.trim()) {
      return res.status(400).json({ error: 'Service title is required' })
    }

    const result = await service.createService(req.user!.userId, {
      title,
      description,
      icon,
      iconUrl,
      isActive,
    })
    return res.status(201).json(result)
  } catch (err: any) {
    switch (err.message) {
      case 'TITLE_REQUIRED':
        return res.status(400).json({ error: 'Service title is required' })
      case 'TITLE_TOO_LONG':
        return res.status(400).json({ error: 'Title must be 100 characters or less' })
      case 'DESCRIPTION_TOO_LONG':
        return res.status(400).json({ error: 'Description must be 1000 characters or less' })
      default:
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

export async function updateHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.updateService(
      req.user!.userId,
      req.params.id,
      req.body
    )
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'SERVICE_NOT_FOUND')
      return res.status(404).json({ error: 'Service not found' })
    if (err.message === 'TITLE_TOO_LONG')
      return res.status(400).json({ error: 'Title must be 100 characters or less' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function deleteHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteService(req.user!.userId, req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'SERVICE_NOT_FOUND')
      return res.status(404).json({ error: 'Service not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function uploadIconHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No icon file provided (field name: "icon")' })
    }

    const result = await service.uploadServiceIcon(
      req.user!.userId,
      req.params.id,
      req.file.buffer
    )
    return res.json({
      message: 'Icon uploaded successfully',
      iconUrl: result.iconUrl,
    })
  } catch (err: any) {
    if (err.message === 'SERVICE_NOT_FOUND')
      return res.status(404).json({ error: 'Service not found' })
    if (err.message === 'UPLOAD_FAILED')
      return res.status(500).json({ error: 'Failed to upload to Cloudinary' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function reorderHandler(req: AuthRequest, res: Response) {
  try {
    const { orderedIds } = req.body
    if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
      return res.status(400).json({ error: 'orderedIds array is required' })
    }
    const result = await service.reorderServices(req.user!.userId, orderedIds)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_SERVICE_IDS')
      return res.status(400).json({ error: 'Invalid service IDs' })
    return res.status(500).json({ error: 'Server error' })
  }
}