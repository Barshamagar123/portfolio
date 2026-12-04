import { Router } from 'express'
import dashboardRoutes from './dashboard/dashboard.routes'
import profileRoutes from './profile/profile.routes'
import skillsRoutes from './skills/skills.routes'
import servicesRoutes from './services/services.routes'
const router = Router()

router.use('/dashboard', dashboardRoutes)   // → /api/user/dashboard
router.use('/profile', profileRoutes)                    // ← ADD
router.use('/skills', skillsRoutes)   // ← ADD
router.use('/services', servicesRoutes)

export default router