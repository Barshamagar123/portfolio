import { Router } from 'express'
import * as c from './inquires.controller'

const router = Router()

// Static routes first
router.get('/unread-count', c.unreadCountHandler)

// CRUD
router.get('/', c.listHandler)
router.get('/:id', c.getOneHandler)
router.put('/:id/read', c.markReadHandler)
router.put('/:id/replied', c.markRepliedHandler)
router.delete('/:id', c.deleteHandler)

export default router