
import { Router } from 'express'
import {
  getExperiencesHandler,
  getExperienceByIdHandler,
  createExperienceHandler,
  updateExperienceHandler,
  deleteExperienceHandler,
} from './experience.controller'

const router = Router()

// Get all experiences
router.get('/', getExperiencesHandler)

// Get single experience
router.get('/:experienceId', getExperienceByIdHandler)

// Create experience
router.post('/', createExperienceHandler)

// Update experience
router.put('/:experienceId', updateExperienceHandler)

// Delete experience
router.delete('/:experienceId', deleteExperienceHandler)

export default router
