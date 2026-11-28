import { Router } from 'express'
import { auth } from '../../middleware/auth.middleware'
import { requireSuperadmin } from '../../middleware/role.middleware'
import userRoutes from './users/users.routes'
import statsRoutes from './stats/stats.routes'
import themeRoutes from './themes/themes.routes'
const router = Router()

// Every route below requires a valid JWT + SUPERADMIN role
router.use(auth, requireSuperadmin)

router.use('/users', userRoutes)
router.use('/stats', statsRoutes)  
router.use('/themes',themeRoutes)  
export default router