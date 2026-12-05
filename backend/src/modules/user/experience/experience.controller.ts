
import type { Response } from 'express'
import type { AuthRequest } from '../../../middleware/auth.middleware'

import {
  getExperiences,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience,
} from './experience.services'

import type {
  ExperiencePayload,
  UpdateExperiencePayload,
} from './experience.services'

// ============================================
// GET ALL EXPERIENCES
// ============================================

export async function getExperiencesHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = req.user!.userId

    const experiences = await getExperiences(userId)

    return res.status(200).json({
      success: true,
      message: 'Experiences retrieved successfully',
      data: experiences,
    })
  } catch (error) {
    console.error('GET EXPERIENCES ERROR:', error)

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve experiences',
    })
  }
}

// ============================================
// GET SINGLE EXPERIENCE
// ============================================

export async function getExperienceByIdHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = req.user!.userId
    const experienceId = req.params.experienceId

    const experience = await getExperienceById(
      userId,
      experienceId
    )

    return res.status(200).json({
      success: true,
      message: 'Experience retrieved successfully',
      data: experience,
    })
  } catch (error) {
    console.error('GET EXPERIENCE ERROR:', error)

    if (
      error instanceof Error &&
      error.message === 'EXPERIENCE_NOT_FOUND'
    ) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve experience',
    })
  }
}

// ============================================
// CREATE EXPERIENCE
// ============================================

export async function createExperienceHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = req.user!.userId

    const payload = req.body as ExperiencePayload

    const experience = await createExperience(
      userId,
      payload
    )

    return res.status(201).json({
      success: true,
      message: 'Experience created successfully',
      data: experience,
    })
  } catch (error) {
    console.error('CREATE EXPERIENCE ERROR:', error)

    if (error instanceof Error) {
      if (error.message === 'COMPANY_REQUIRED') {
        return res.status(400).json({
          success: false,
          message: 'Company name is required',
        })
      }

      if (error.message === 'ROLE_REQUIRED') {
        return res.status(400).json({
          success: false,
          message: 'Job role is required',
        })
      }

      if (error.message === 'INVALID_DATE') {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid date',
        })
      }

      if (error.message === 'INVALID_DATE_RANGE') {
        return res.status(400).json({
          success: false,
          message: 'End date cannot be earlier than start date',
        })
      }
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to create experience',
    })
  }
}

// ============================================
// UPDATE EXPERIENCE
// ============================================

export async function updateExperienceHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = req.user!.userId
    const experienceId = req.params.experienceId

    const payload = req.body as UpdateExperiencePayload

    const experience = await updateExperience(
      userId,
      experienceId,
      payload
    )

    return res.status(200).json({
      success: true,
      message: 'Experience updated successfully',
      data: experience,
    })
  } catch (error) {
    console.error('UPDATE EXPERIENCE ERROR:', error)

    if (error instanceof Error) {
      if (error.message === 'EXPERIENCE_NOT_FOUND') {
        return res.status(404).json({
          success: false,
          message: 'Experience not found',
        })
      }

      if (error.message === 'COMPANY_REQUIRED') {
        return res.status(400).json({
          success: false,
          message: 'Company name is required',
        })
      }

      if (error.message === 'ROLE_REQUIRED') {
        return res.status(400).json({
          success: false,
          message: 'Job role is required',
        })
      }

      if (error.message === 'INVALID_DATE') {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid date',
        })
      }

      if (error.message === 'INVALID_DATE_RANGE') {
        return res.status(400).json({
          success: false,
          message: 'End date cannot be earlier than start date',
        })
      }
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to update experience',
    })
  }
}

// ============================================
// DELETE EXPERIENCE
// ============================================

export async function deleteExperienceHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = req.user!.userId
    const experienceId = req.params.experienceId

    await deleteExperience(userId, experienceId)

    return res.status(200).json({
      success: true,
      message: 'Experience deleted successfully',
    })
  } catch (error) {
    console.error('DELETE EXPERIENCE ERROR:', error)

    if (
      error instanceof Error &&
      error.message === 'EXPERIENCE_NOT_FOUND'
    ) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to delete experience',
    })
  }
}
