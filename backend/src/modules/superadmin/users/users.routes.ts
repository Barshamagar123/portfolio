import { Router } from 'express'
import * as c from './users.controller'

const router = Router()

// POST   /api/superadmin/users
router.post('/', c.createUserHandler)

// GET    /api/superadmin/users
router.get('/', c.listUsersHandler)

// GET    /api/superadmin/users/:id
router.get('/:id', c.getUserHandler)

// PUT    /api/superadmin/users/:id
router.put('/:id', c.updateUserHandler)

// DELETE /api/superadmin/users/:id
router.delete('/:id', c.deleteUserHandler)

// POST   /api/superadmin/users/:id/suspend
router.post('/:id/suspend', c.suspendUserHandler)

// POST   /api/superadmin/users/:id/unsuspend    ← NEW
router.post('/:id/unsuspend', c.unsuspendUserHandler)

// POST   /api/superadmin/users/:id/reset-password
router.post('/:id/reset-password', c.resetPasswordHandler)

// POST   /api/superadmin/users/:id/resend-invite
router.post('/:id/resend-invite', c.resendInviteHandler)

// POST   /api/superadmin/users/:id/impersonate
router.post('/:id/impersonate', c.impersonateHandler)

export default router