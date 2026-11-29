import { Router } from 'express'
import dashboardRoutes from './dashboard/dashboard.routes'

const router = Router()

router.use('/dashboard', dashboardRoutes)   // → /api/user/dashboard

export default router