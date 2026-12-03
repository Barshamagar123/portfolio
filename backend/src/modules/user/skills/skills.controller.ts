import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './skills.services'

// ─────────────────────────────────────────────
// GET /api/user/skills
// ─────────────────────────────────────────────
export async function listHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.listSkills(req.user!.userId)
    return res.json(data)
  } catch (err) {
    console.error('List skills error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// POST /api/user/skills
// ─────────────────────────────────────────────
export async function createHandler(req: AuthRequest, res: Response) {
  try {
    const { name, level, category } = req.body
    if (!name?.trim()) {
      return res.status(400).json({ error: 'Skill name is required' })
    }

    const skill = await service.createSkill(req.user!.userId, {
      name,
      level,
      category,
    })
    return res.status(201).json(skill)
  } catch (err: any) {
    switch (err.message) {
      case 'NAME_REQUIRED':
        return res.status(400).json({ error: 'Skill name is required' })
      case 'NAME_TOO_LONG':
        return res.status(400).json({ error: 'Skill name must be 50 characters or less' })
      case 'LEVEL_TOO_LONG':
        return res.status(400).json({ error: 'Level must be 30 characters or less' })
      case 'CATEGORY_TOO_LONG':
        return res.status(400).json({ error: 'Category must be 30 characters or less' })
      case 'DUPLICATE_SKILL':
        return res.status(409).json({ error: 'You already have this skill' })
      default:
        console.error('Create skill error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

// ─────────────────────────────────────────────
// PUT /api/user/skills/:id
// ─────────────────────────────────────────────
export async function updateHandler(req: AuthRequest, res: Response) {
  try {
    const skill = await service.updateSkill(
      req.user!.userId,
      req.params.id,
      req.body
    )
    return res.json(skill)
  } catch (err: any) {
    switch (err.message) {
      case 'SKILL_NOT_FOUND':
        return res.status(404).json({ error: 'Skill not found' })
      case 'NAME_REQUIRED':
        return res.status(400).json({ error: 'Skill name is required' })
      case 'NAME_TOO_LONG':
        return res.status(400).json({ error: 'Skill name must be 50 characters or less' })
      case 'LEVEL_TOO_LONG':
        return res.status(400).json({ error: 'Level must be 30 characters or less' })
      case 'CATEGORY_TOO_LONG':
        return res.status(400).json({ error: 'Category must be 30 characters or less' })
      case 'DUPLICATE_SKILL':
        return res.status(409).json({ error: 'You already have this skill' })
      default:
        console.error('Update skill error:', err)
        return res.status(500).json({ error: 'Server error' })
    }
  }
}

// ─────────────────────────────────────────────
// DELETE /api/user/skills/:id
// ─────────────────────────────────────────────
export async function deleteHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteSkill(req.user!.userId, req.params.id)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'SKILL_NOT_FOUND') {
      return res.status(404).json({ error: 'Skill not found' })
    }
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// PUT /api/user/skills/reorder
// Body: { orderedIds: string[] }
// ─────────────────────────────────────────────
export async function reorderHandler(req: AuthRequest, res: Response) {
  try {
    const { orderedIds } = req.body
    if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
      return res.status(400).json({ error: 'orderedIds array is required' })
    }

    const result = await service.reorderSkills(req.user!.userId, orderedIds)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_SKILL_IDS') {
      return res.status(400).json({ error: 'Invalid skill IDs' })
    }
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// GET /api/user/skills/categories
// ─────────────────────────────────────────────
export async function getCategoriesHandler(req: AuthRequest, res: Response) {
  try {
    const categories = await service.getUserCategories(req.user!.userId)
    return res.json({ categories })
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// GET /api/user/skills/levels
// ─────────────────────────────────────────────
export async function getLevelsHandler(req: AuthRequest, res: Response) {
  try {
    const levels = await service.getUserLevels(req.user!.userId)
    return res.json({ levels })
  } catch (err) {
    return res.status(500).json({ error: 'Server error' })
  }
}