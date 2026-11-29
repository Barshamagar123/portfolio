import { Router } from 'express'
import {
  getDashboardHandler,
  publishHandler,
  unpublishHandler,
} from './dashboard.controller'

const router = Router()

router.get('/', getDashboardHandler)
router.post('/publish', publishHandler)
router.post('/unpublish', unpublishHandler)

export default router