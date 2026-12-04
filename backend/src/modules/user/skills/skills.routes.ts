
import { Router } from 'express'
import * as c from './skills.controller'
import { auth } from '../../../middleware/auth.middleware'
import { upload } from '../../../middleware/upload.middleware'

const router = Router()

// Protect all skill routes
router.use(auth)

// Get all skills
router.get('/', c.getSkillsHandler)

// Get skill categories and levels
router.get('/options', c.getSkillOptionsHandler)

// Create skill
router.post('/', c.createSkillHandler)

// Update skill
router.put('/:skillId', c.updateSkillHandler)

// Upload or replace skill logo — field name must be "logo"
router.post(
  '/:skillId/logo',
  upload.single('logo'),
  c.uploadSkillLogoHandler
)

// Delete skill logo
router.delete('/:skillId/logo', c.deleteSkillLogoHandler)

// Delete skill
router.delete('/:skillId', c.deleteSkillHandler)

export default router
