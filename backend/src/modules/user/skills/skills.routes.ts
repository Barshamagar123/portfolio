
import { Router } from 'express'
import * as controller from './skills.controller'
import { auth } from '../../../middleware/auth.middleware'
import {
  upload,
  uploadErrorHandler,
} from '../../../middleware/upload.middleware'

const router = Router()

router.use(auth)

router.get('/', controller.getSkillsHandler)
router.get('/options', controller.getSkillOptionsHandler)
router.post('/', controller.createSkillHandler)
router.put('/:skillId', controller.updateSkillHandler)

router.post(
  '/:skillId/logo',
  (req, res, next) => {
    upload.single('logo')(req, res, (err) => {
      if (err) {
        return uploadErrorHandler(err, req, res, next)
      }

      next()
    })
  },
  controller.uploadSkillLogoHandler
)

router.delete('/:skillId/logo', controller.deleteSkillLogoHandler)
router.delete('/:skillId', controller.deleteSkillHandler)

export default router
