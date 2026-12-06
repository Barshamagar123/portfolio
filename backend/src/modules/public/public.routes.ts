import { Router } from 'express'
import { submitInquiryHandler } from './public.controller'

const router = Router()

// POST /api/public/:username/inquiry
router.post('/:username/inquiry', submitInquiryHandler)

export default router