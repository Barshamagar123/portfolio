import { Router } from 'express'
import * as c from './projects.controller'
import { upload } from '../../../middleware/upload.middleware'

const router = Router()

// Static routes first
router.put('/reorder', c.reorderHandler)
router.get('/suggestions', c.suggestionsHandler)

// CRUD
router.get('/', c.listHandler)
router.post('/', c.createHandler)
router.get('/:id', c.getHandler)
router.put('/:id', c.updateHandler)
router.delete('/:id', c.deleteHandler)

// Image uploads (field name: "image")
router.post('/:id/cover', upload.single('image'), c.uploadCoverHandler)
router.post('/:id/gallery', upload.single('image'), c.uploadGalleryHandler)
router.delete('/:id/gallery/:imageId', c.deleteGalleryHandler)

export default router