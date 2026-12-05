import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './projects.service'

// ─────────────────────────────────────────────
// LIST
// ─────────────────────────────────────────────
export async function listHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.listProjects(req.user!.userId)
    return res.json(data)
  } catch {
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// GET ONE
// ─────────────────────────────────────────────
export async function getHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getProject(req.user!.userId, req.params.id)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// CREATE
// ─────────────────────────────────────────────
export async function createHandler(req: AuthRequest, res: Response) {
  try {
    const { title } = req.body
    if (!title?.trim()) {
      return res.status(400).json({ error: 'Project title is required' })
    }
    const result = await service.createProject(req.user!.userId, req.body)
    return res.status(201).json(result)
  } catch (err: any) {
    switch (err.message) {
      case 'TITLE_REQUIRED':
        return res.status(400).json({ error: 'Project title is required' })
      case 'TITLE_TOO_LONG':
        return res.status(400).json({ error: 'Title must be 100 characters or less' })
      case 'DESCRIPTION_TOO_LONG':
        return res.status(400).json({ error: 'Description must be 500 characters or less' })
      case 'FULL_DESCRIPTION_TOO_LONG':
        return res.status(400).json({ error: 'Full description must be 5000 characters or less' })
      case 'INVALID_LINK':
        return res.status(400).json({ error: 'Live URL must start with http:// or https://' })
      case 'INVALID_GITHUBURL':
        return res.status(400).json({ error: 'GitHub URL must start with http:// or https://' })
      case 'INVALID_DEMOURL':
        return res.status(400).json({ error: 'Demo URL must start with http:// or https://' })
      case 'INVALID_DOCSURL':
        return res.status(400).json({ error: 'Docs URL must start with http:// or https://' })
      case 'TOO_MANY_TAGS':
        return res.status(400).json({ error: 'Maximum 15 tags allowed' })
      case 'CATEGORY_TOO_LONG':
        return res.status(400).json({ error: 'Category must be 30 characters or less' })
      default:
        console.error('Create project error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

// ─────────────────────────────────────────────
// UPDATE
// ─────────────────────────────────────────────
export async function updateHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.updateProject(
      req.user!.userId,
      req.params.id,
      req.body
    )
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    if (err.message === 'TITLE_TOO_LONG')
      return res.status(400).json({ error: 'Title must be 100 characters or less' })
    if (err.message === 'TOO_MANY_TAGS')
      return res.status(400).json({ error: 'Maximum 15 tags allowed' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────────
export async function deleteHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteProject(req.user!.userId, req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// UPLOAD COVER
// ─────────────────────────────────────────────
export async function uploadCoverHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided (field name: "image")' })
    }
    const result = await service.uploadCoverImage(
      req.user!.userId,
      req.params.id,
      req.file.buffer
    )
    return res.json({
      message: 'Cover image uploaded',
      imageUrl: result.imageUrl,
    })
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    if (err.message === 'UPLOAD_FAILED')
      return res.status(500).json({ error: 'Failed to upload to Cloudinary' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// UPLOAD GALLERY IMAGE
// ─────────────────────────────────────────────
export async function uploadGalleryHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided (field name: "image")' })
    }
    const caption = req.body?.caption
    const result = await service.uploadGalleryImage(
      req.user!.userId,
      req.params.id,
      req.file.buffer,
      caption
    )
    return res.status(201).json({
      message: 'Gallery image uploaded',
      image: result,
    })
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    if (err.message === 'UPLOAD_FAILED')
      return res.status(500).json({ error: 'Failed to upload to Cloudinary' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// DELETE GALLERY IMAGE
// ─────────────────────────────────────────────
export async function deleteGalleryHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteGalleryImage(
      req.user!.userId,
      req.params.id,
      req.params.imageId
    )
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    if (err.message === 'IMAGE_NOT_FOUND')
      return res.status(404).json({ error: 'Image not found' })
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
    const result = await service.reorderProjects(req.user!.userId, orderedIds)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_PROJECT_IDS')
      return res.status(400).json({ error: 'Invalid project IDs' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// SUGGESTIONS
// ─────────────────────────────────────────────
export async function suggestionsHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getProjectSuggestions(req.user!.userId)
    return res.json(data)
  } catch {
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// PUBLIC: GET BY SLUG (no auth needed)
// ─────────────────────────────────────────────
import { Request } from 'express'

export async function publicGetHandler(req: Request, res: Response) {
  try {
    const data = await service.getPublicProject(
      req.params.username,
      req.params.slug
    )
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND' || err.message === 'PROJECT_NOT_FOUND')
      return res.status(404).json({ error: 'Project not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}