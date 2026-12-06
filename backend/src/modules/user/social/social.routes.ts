import { Router } from 'express'
import * as c from './social.controller'

const router = Router()

// Static routes (before :id)
router.put('/reorder', c.reorderHandler)
router.get('/suggestions', c.suggestionsHandler)

// CRUD
router.get('/', c.listHandler)
router.post('/', c.createHandler)
router.put('/:id', c.updateHandler)
router.delete('/:id', c.deleteHandler)

export default router