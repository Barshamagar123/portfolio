import { Router } from 'express'
import * as controller from './skills.controller'
import { auth } from '../../../middleware/auth.middleware'
import { upload } from '../../../middleware/upload.middleware'

const router = Router()

// Require authentication for all skill endpoints.
router.use(auth)

// Get all skills
router.get('/', controller.getSkillsHandler)

// Get dynamic categories and levels
router.get('/options', controller.getSkillOptionsHandler)

// Create skill
router.post('/', controller.createSkillHandler)

// Update skill details
router.put('/:skillId', controller.updateSkillHandler)

// Upload or replace skill logo
router.post(
  '/:skillId/logo',
  upload.single('logo'),
  controller.uploadSkillLogoHandler
)

// Delete skill logo
router.delete('/:skillId/logo', controller.deleteSkillLogoHandler)

// Delete skill
router.delete('/:skillId', controller.deleteSkillHandler)

export default router