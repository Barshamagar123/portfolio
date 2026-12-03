import { Router } from 'express'
import * as c from './skills.controller'

const router = Router()

// ─── Static routes (MUST come before :id) ───
router.get('/categories', c.getCategoriesHandler)
router.get('/levels', c.getLevelsHandler)
router.put('/reorder', c.reorderHandler)

// ─── CRUD routes ───
router.get('/', c.listHandler)
router.post('/', c.createHandler)
router.put('/:id', c.updateHandler)
router.delete('/:id', c.deleteHandler)

export default router