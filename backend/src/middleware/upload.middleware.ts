
import multer from 'multer'

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5 MB

const storage = multer.memoryStorage()

const fileFilter = (
  _req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'image/webp',
  ]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('UNSUPPORTED_IMAGE_FORMAT'))
  }
}

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
})

// Friendly upload error handler
export function uploadErrorHandler(
  err: any,
  _req: any,
  res: any,
  next: any
) {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message:
          'Your image is too large. The maximum allowed size is 5 MB. Please choose a smaller image and try again.',
      })
    }
  }

  if (err.message === 'UNSUPPORTED_IMAGE_FORMAT') {
    return res.status(400).json({
      success: false,
      message:
        'This image format is not supported. Please upload a PNG, JPG, or WebP image.',
    })
  }

  next(err)
}
