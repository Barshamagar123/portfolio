import { Router } from 'express'
import dashboardRoutes from './dashboard/dashboard.routes'
import profileRoutes from './profile/profile.routes'
import skillsRoutes from './skills/skills.routes'
import servicesRoutes from './services/services.routes'
import projectsRoutes from './projects/projects.routes'
import experienceRoutes from './experience/experience.routes'
import educationRoutes from './education/education.routes'
import socialRoutes from './social/social.routes'
import appearanceRoutes from './appearance/appearance.routes'
import previewRoutes from './preview/preview.routes'
import inquiriesRoutes from './inquiries/inquires.routes'

const router = Router()

router.use('/dashboard', dashboardRoutes)   // → /api/user/dashboard
router.use('/profile', profileRoutes)                    // ← ADD
router.use('/skills', skillsRoutes)   // ← ADD
router.use('/services', servicesRoutes)
router.use('/projects',projectsRoutes)
router.use('/experience',experienceRoutes)
router.use('/education',educationRoutes)
router.use('/social', socialRoutes)   // ← ADD
router.use('/appearance', appearanceRoutes)   // ← ADD
router.use('/preview', previewRoutes)   // ← ADD
router.use('/inquiries', inquiriesRoutes)   // ← ADD

export default router