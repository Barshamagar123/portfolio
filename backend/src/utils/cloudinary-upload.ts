import { v2 as cloudinary } from 'cloudinary'
import { UploadApiResponse } from 'cloudinary'

export function uploadToCloudinary(
  file: Express.Multer.File,
  folder: string
): Promise<UploadApiResponse> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
      },
      (error, result) => {
        if (error || !result) {
          return reject(error || new Error('Cloudinary upload failed'))
        }

        resolve(result)
      }
    )

    stream.end(file.buffer)
  })
}

export async function deleteFromCloudinary(publicId: string) {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: 'image',
  })
}