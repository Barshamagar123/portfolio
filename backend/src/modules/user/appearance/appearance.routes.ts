import { Router } from 'express'
import * as c from './appearance.controller'

const router = Router()

router.get('/', c.getAppearanceHandler)
router.put('/', c.updateAppearanceHandler)
router.get('/themes', c.listThemesHandler)
router.delete('/theme', c.removeThemeHandler)

export default router