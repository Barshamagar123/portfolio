import { Router } from 'express'
import { getPreviewHandler } from './preview.controller'

const router = Router()

router.get('/', getPreviewHandler)

export default router