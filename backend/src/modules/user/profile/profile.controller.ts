import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './profile.service'

export async function getProfileHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getProfile(req.user!.userId)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function updateProfileHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.updateProfile(req.user!.userId, req.body)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'USER_NOT_FOUND')
      return res.status(404).json({ error: 'User not found' })
    if (err.message === 'INVALID_AGE')
      return res.status(400).json({ error: 'Age must be between 13 and 120' })
    if (err.message === 'INVALID_RESUME_URL')
      return res.status(400).json({ error: 'Resume URL must start with http:// or https://' })
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function uploadPhotoHandler(req: AuthRequest, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided (field name: "photo")' })
    }

    const result = await service.uploadProfilePhoto(req.user!.userId, req.file.buffer)
    return res.json({
      message: 'Photo uploaded successfully',
      photoUrl: result.photoUrl,
    })
  } catch (err: any) {
    if (err.message === 'UPLOAD_FAILED')
      return res.status(500).json({ error: 'Failed to upload to Cloudinary' })
    console.error('Photo upload error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

export async function deletePhotoHandler(req: AuthRequest, res: Response) {
  try {
    const result = await service.deleteProfilePhoto(req.user!.userId)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'NO_PHOTO')
      return res.status(400).json({ error: 'No photo to delete' })
    return res.status(500).json({ error: 'Server error' })
  }
}