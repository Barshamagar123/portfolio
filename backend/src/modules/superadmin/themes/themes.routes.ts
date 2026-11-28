import { Router } from 'express'
import * as c from './themes.controller'

const router = Router()
router.post('/', c.createThemeHandler)
router.get('/', c.listThemesHandler)
router.put('/:id', c.updateThemeHandler)
router.delete('/:id', c.deleteThemeHandler)
export default router