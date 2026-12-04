import { Router } from 'express'
import * as c from './services.controller'
import { upload } from '../../../middleware/upload.middleware'

const router = Router()

// Static routes
router.put('/reorder', c.reorderHandler)

// CRUD
router.get('/', c.listHandler)
router.post('/', c.createHandler)
router.put('/:id', c.updateHandler)
router.delete('/:id', c.deleteHandler)

// Icon upload — field name must be "icon"
router.post('/:id/icon', upload.single('icon'), c.uploadIconHandler)

export default router