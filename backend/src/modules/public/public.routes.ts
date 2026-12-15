import { Router } from 'express'
import {
	getPublishedPortfolioHandler,
	getPublishedProjectHandler,
	submitInquiryHandler,
} from './public.controller'

const router = Router()

router.get('/:username', getPublishedPortfolioHandler)
router.get('/:username/projects/:slug', getPublishedProjectHandler)
router.post('/:username/inquiry', submitInquiryHandler)

export default router