
import type { Response } from 'express'
import type { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './skills.services'

// GET ALL SKILLS
export async function getSkillsHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const data = await service.getSkills(req.user!.userId)

    return res.status(200).json({
      success: true,
      message: 'Skills retrieved successfully',
      data,
    })
  } catch (error) {
    console.error('GET SKILLS ERROR:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve skills',
    })
  }
}

// GET SKILL OPTIONS
export async function getSkillOptionsHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const data = await service.getSkillOptions(req.user!.userId)

    return res.status(200).json({
      success: true,
      message: 'Skill options retrieved successfully',
      data,
    })
  } catch (error) {
    console.error('GET SKILL OPTIONS ERROR:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve skill options',
    })
  }
}

// CREATE SKILL
export async function createSkillHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const { name, category, level } = req.body

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Skill name is required',
      })
    }

    if (
      category !== undefined &&
      category !== null &&
      typeof category !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Category must be a string',
      })
    }

    if (
      level !== undefined &&
      level !== null &&
      typeof level !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Level must be a string',
      })
    }

    const data = await service.createSkill(
      req.user!.userId,
      { name, category, level }
    )

    return res.status(201).json({
      success: true,
      message: 'Skill created successfully',
      data,
    })
  } catch (error: any) {
    console.error('CREATE SKILL ERROR:', error)

    if (error.code === 'P2002') {
      return res.status(409).json({
        success: false,
        message: 'This skill already exists',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to create skill',
    })
  }
}

// UPDATE SKILL
export async function updateSkillHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const { skillId } = req.params
    const { name, category, level } = req.body

    if (
      name !== undefined &&
      (typeof name !== 'string' || !name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Skill name must be a non-empty string',
      })
    }

    if (
      category !== undefined &&
      category !== null &&
      typeof category !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Category must be a string',
      })
    }

    if (
      level !== undefined &&
      level !== null &&
      typeof level !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Level must be a string',
      })
    }

    const data = await service.updateSkill(
      req.user!.userId,
      skillId,
      { name, category, level }
    )

    return res.status(200).json({
      success: true,
      message: 'Skill updated successfully',
      data,
    })
  } catch (error: any) {
    console.error('UPDATE SKILL ERROR:', error)

    if (error.message === 'SKILL_NOT_FOUND') {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    if (error.code === 'P2002') {
      return res.status(409).json({
        success: false,
        message: 'This skill already exists',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to update skill',
    })
  }
}

// UPLOAD OR REPLACE SKILL LOGO
export async function uploadSkillLogoHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const { skillId } = req.params

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a logo image',
      })
    }

    const data = await service.uploadSkillLogo(
      req.user!.userId,
      skillId,
      req.file
    )

    return res.status(200).json({
      success: true,
      message: 'Skill logo uploaded successfully',
      data,
    })
  } catch (error: any) {
    console.error('UPLOAD SKILL LOGO ERROR:', error)

    if (error.message === 'SKILL_NOT_FOUND') {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    if (error.message === 'LOGO_FILE_REQUIRED') {
      return res.status(400).json({
        success: false,
        message: 'Please select a logo image',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to upload skill logo',
    })
  }
}

// DELETE SKILL LOGO
export async function deleteSkillLogoHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const { skillId } = req.params

    const data = await service.deleteSkillLogo(
      req.user!.userId,
      skillId
    )

    return res.status(200).json({
      success: true,
      message: 'Skill logo deleted successfully',
      data,
    })
  } catch (error: any) {
    console.error('DELETE SKILL LOGO ERROR:', error)

    if (error.message === 'SKILL_NOT_FOUND') {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    if (error.message === 'SKILL_LOGO_NOT_FOUND') {
      return res.status(404).json({
        success: false,
        message: 'This skill does not have a logo',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to delete skill logo',
    })
  }
}

// DELETE SKILL
export async function deleteSkillHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const { skillId } = req.params

    await service.deleteSkill(
      req.user!.userId,
      skillId
    )

    return res.status(200).json({
      success: true,
      message: 'Skill deleted successfully',
    })
  } catch (error: any) {
    console.error('DELETE SKILL ERROR:', error)

    if (error.message === 'SKILL_NOT_FOUND') {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to delete skill',
    })
  }
}
