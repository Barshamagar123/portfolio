
import type { Response } from 'express'
import type { AuthRequest } from '../../../middleware/auth.middleware'

import {
  getEducations,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation,
} from './education.services'

import type { EducationInput } from './education.services'

function getUserId(req: AuthRequest): string | null {
  return req.user?.userId ?? null
}

function validateEducation(
  body: Record<string, unknown>,
  isUpdate = false
): { data?: Partial<EducationInput>; error?: string } {
  const data: Partial<EducationInput> = {}

  // Institution is required when creating or updating it.
  if (!isUpdate || body.institution !== undefined) {
    if (
      typeof body.institution !== 'string' ||
      !body.institution.trim()
    ) {
      return { error: 'Institution name is required.' }
    }

    data.institution = body.institution.trim()
  }

  // Degree is optional.
  if (body.degree !== undefined) {
    if (
      body.degree !== null &&
      typeof body.degree !== 'string'
    ) {
      return { error: 'Degree must be text.' }
    }

    data.degree =
      typeof body.degree === 'string'
        ? body.degree.trim() || null
        : null
  }

  // Field of study is optional.
  if (body.fieldOfStudy !== undefined) {
    if (
      body.fieldOfStudy !== null &&
      typeof body.fieldOfStudy !== 'string'
    ) {
      return { error: 'Field of study must be text.' }
    }

    data.fieldOfStudy =
      typeof body.fieldOfStudy === 'string'
        ? body.fieldOfStudy.trim() || null
        : null
  }

  // Year is an optional STRING in your Prisma schema.
  if (body.year !== undefined) {
    if (
      body.year !== null &&
      typeof body.year !== 'string'
    ) {
      return { error: 'Year must be text.' }
    }

    data.year =
      typeof body.year === 'string'
        ? body.year.trim() || null
        : null
  }

  // Currently studying.
  if (body.isCurrent !== undefined) {
    if (typeof body.isCurrent !== 'boolean') {
      return {
        error: 'Currently studying must be true or false.',
      }
    }

    data.isCurrent = body.isCurrent
  }

  // Description is optional.
  if (body.description !== undefined) {
    if (
      body.description !== null &&
      typeof body.description !== 'string'
    ) {
      return { error: 'Description must be text.' }
    }

    data.description =
      typeof body.description === 'string'
        ? body.description.trim() || null
        : null
  }

  return { data }
}

export async function getEducationsHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = getUserId(req)

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized.',
      })
    }

    const educations = await getEducations(userId)

    return res.status(200).json({
      success: true,
      data: educations,
    })
  } catch (error) {
    console.error('GET EDUCATIONS ERROR:', error)

    return res.status(500).json({
      success: false,
      error: 'Failed to fetch education records.',
    })
  }
}

export async function getEducationByIdHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = getUserId(req)

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized.',
      })
    }

    const educationId = String(req.params.educationId)
    const education = await getEducationById(userId, educationId)

    if (!education) {
      return res.status(404).json({
        success: false,
        error: 'Education record not found.',
      })
    }

    return res.status(200).json({
      success: true,
      data: education,
    })
  } catch (error) {
    console.error('GET EDUCATION ERROR:', error)

    return res.status(500).json({
      success: false,
      error: 'Failed to fetch education record.',
    })
  }
}

export async function createEducationHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = getUserId(req)

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized.',
      })
    }

    const validation = validateEducation(
      req.body as Record<string, unknown>
    )

    if (validation.error || !validation.data) {
      return res.status(400).json({
        success: false,
        error: validation.error,
      })
    }

    const education = await createEducation(
      userId,
      validation.data as EducationInput
    )

    return res.status(201).json({
      success: true,
      message: 'Education added successfully.',
      data: education,
    })
  } catch (error) {
    console.error('CREATE EDUCATION ERROR:', error)

    return res.status(500).json({
      success: false,
      error: 'Failed to create education record.',
    })
  }
}

export async function updateEducationHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = getUserId(req)

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized.',
      })
    }

    const educationId = String(req.params.educationId)

    const validation = validateEducation(
      req.body as Record<string, unknown>,
      true
    )

    if (validation.error || !validation.data) {
      return res.status(400).json({
        success: false,
        error: validation.error,
      })
    }

    const education = await updateEducation(
      userId,
      educationId,
      validation.data
    )

    if (!education) {
      return res.status(404).json({
        success: false,
        error: 'Education record not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Education updated successfully.',
      data: education,
    })
  } catch (error) {
    console.error('UPDATE EDUCATION ERROR:', error)

    return res.status(500).json({
      success: false,
      error: 'Failed to update education record.',
    })
  }
}

export async function deleteEducationHandler(
  req: AuthRequest,
  res: Response
) {
  try {
    const userId = getUserId(req)

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized.',
      })
    }

    const educationId = String(req.params.educationId)
    const education = await deleteEducation(userId, educationId)

    if (!education) {
      return res.status(404).json({
        success: false,
        error: 'Education record not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Education deleted successfully.',
    })
  } catch (error) {
    console.error('DELETE EDUCATION ERROR:', error)

    return res.status(500).json({
      success: false,
      error: 'Failed to delete education record.',
    })
  }
}
