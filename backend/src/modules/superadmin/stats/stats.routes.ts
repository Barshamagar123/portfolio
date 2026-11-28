import { Router } from 'express'
import { getStatsHandler } from './stats.controller'

const router = Router()

// GET /api/superadmin/stats
router.get('/', getStatsHandler)

export default router