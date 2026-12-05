
import { Router } from 'express'

import {
  getEducationsHandler,
  getEducationByIdHandler,
  createEducationHandler,
  updateEducationHandler,
  deleteEducationHandler,
} from './education.controller'

const router = Router()

router.get('/', getEducationsHandler)
router.get('/:educationId', getEducationByIdHandler)
router.post('/', createEducationHandler)
router.put('/:educationId', updateEducationHandler)
router.delete('/:educationId', deleteEducationHandler)

export default router
