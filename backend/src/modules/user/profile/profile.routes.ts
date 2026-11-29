import { Router } from 'express'
import * as c from './profile.controller'
import { upload } from '../../../middleware/upload.middleware'

const router = Router()

router.get('/', c.getProfileHandler)
router.put('/', c.updateProfileHandler)

// Photo upload — field name must be "photo"
router.post('/photo', upload.single('photo'), c.uploadPhotoHandler)
router.delete('/photo', c.deletePhotoHandler)

export default router