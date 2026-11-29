import { Router } from 'express'
import { auth } from '../../middleware/auth.middleware'
import {
  superadminLoginHandler,
  userLoginHandler,
  changePasswordHandler,
} from './auth.controller'

const router = Router()

// Superadmin login
router.post('/superadmin/login', superadminLoginHandler)

// User login
router.post('/login', userLoginHandler)              // ← NEW

// Change password (auth required)
router.post('/change-password', auth, changePasswordHandler)  // ← NEW

export default router