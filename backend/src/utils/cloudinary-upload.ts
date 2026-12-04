
import { v2 as cloudinary } from 'cloudinary'
import type { UploadApiResponse } from 'cloudinary'

export function uploadToCloudinary(
  file: Express.Multer.File,
  folder: string
): Promise<UploadApiResponse> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        timeout: 120000,
      },
      (error, result) => {
        if (error) {
          reject(error)
          return
        }

        if (!result) {
          reject(new Error('Cloudinary returned an empty upload result'))
          return
        }

        resolve(result)
      }
    )

    stream.on('error', reject)
    stream.end(file.buffer)
  })
}

export async function deleteFromCloudinary(
  publicId: string
): Promise<void> {
  if (!publicId) return

  await cloudinary.uploader.destroy(publicId, {
    resource_type: 'image',
    invalidate: true,
  })
}
