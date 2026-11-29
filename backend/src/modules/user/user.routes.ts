import { Router } from 'express'
import dashboardRoutes from './dashboard/dashboard.routes'
import profileRoutes from './profile/profile.routes'
const router = Router()

router.use('/dashboard', dashboardRoutes)   // → /api/user/dashboard
router.use('/profile', profileRoutes)                    // ← ADD

export default router