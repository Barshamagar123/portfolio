import { prisma } from '../../../config/prisma'
import cloudinary from '../../../config/cloudinary'

// ─────────────────────────────────────────────
// GET PROFILE
// ─────────────────────────────────────────────
export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true },
  })
  if (!user) throw new Error('USER_NOT_FOUND')

  const p = user.profile

  return {
    fullName: p?.fullName ?? null,
    age: p?.age ?? null,
    location: p?.location ?? null,
    email: user.email,
    languages: p?.languages ?? [],
    bio: p?.bio ?? null,
    phone: p?.phone ?? null,
    photoUrl: p?.photoUrl ?? null,
    resumeUrl: p?.resumeUrl ?? null,
    username: user.username,
  }
}

// ─────────────────────────────────────────────
// UPDATE PROFILE (upsert)
// ─────────────────────────────────────────────
export async function updateProfile(
  userId: string,
  data: {
    fullName?: string
    age?: number | null
    location?: string
    languages?: string[]
    bio?: string
    phone?: string
    resumeUrl?: string
  }
) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error('USER_NOT_FOUND')

  if (data.age !== undefined && data.age !== null) {
    if (data.age < 13 || data.age > 120) throw new Error('INVALID_AGE')
  }

  if (data.resumeUrl && !/^https?:\/\/.+/.test(data.resumeUrl)) {
    throw new Error('INVALID_RESUME_URL')
  }

  const profile = await prisma.profile.upsert({
    where: { userId },
    update: {
      ...(data.fullName !== undefined && { fullName: data.fullName }),
      ...(data.age !== undefined && { age: data.age }),
      ...(data.location !== undefined && { location: data.location }),
      ...(data.languages !== undefined && { languages: data.languages }),
      ...(data.bio !== undefined && { bio: data.bio }),
      ...(data.phone !== undefined && { phone: data.phone }),
      ...(data.resumeUrl !== undefined && { resumeUrl: data.resumeUrl }),
    },
    create: {
      userId,
      fullName: data.fullName ?? null,
      age: data.age ?? null,
      location: data.location ?? null,
      languages: data.languages ?? [],
      bio: data.bio ?? null,
      phone: data.phone ?? null,
      resumeUrl: data.resumeUrl ?? null,
    },
  })

  return {
    fullName: profile.fullName,
    age: profile.age,
    location: profile.location,
    email: user.email,
    languages: profile.languages,
    bio: profile.bio,
    phone: profile.phone,
    photoUrl: profile.photoUrl,
    resumeUrl: profile.resumeUrl,
  }
}

// ─────────────────────────────────────────────
// UPLOAD PROFILE PHOTO (Cloudinary)
// ─────────────────────────────────────────────
export async function uploadProfilePhoto(userId: string, fileBuffer: Buffer) {
  const user = await prisma.user.findUnique({ where: { id: userId } })
  if (!user) throw new Error('USER_NOT_FOUND')

  const uploadResult: any = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'portfolio_profiles',
        transformation: [
          { width: 500, height: 500, crop: 'fill', gravity: 'face' },
          { quality: 'auto', fetch_format: 'auto' },
        ],
      },
      (error, result) => {
        if (error) reject(error)
        else resolve(result)
      }
    )
    stream.end(fileBuffer)
  })

  if (!uploadResult?.secure_url) throw new Error('UPLOAD_FAILED')

  const updated = await prisma.profile.upsert({
    where: { userId },
    update: { photoUrl: uploadResult.secure_url },
    create: { userId, photoUrl: uploadResult.secure_url },
  })

  return { photoUrl: updated.photoUrl }
}

// ─────────────────────────────────────────────
// DELETE PROFILE PHOTO
// ─────────────────────────────────────────────
export async function deleteProfilePhoto(userId: string) {
  const profile = await prisma.profile.findUnique({ where: { userId } })
  if (!profile?.photoUrl) throw new Error('NO_PHOTO')

  const match = profile.photoUrl.match(/portfolio_profiles\/([^.]+)/)
  if (match) {
    try {
      await cloudinary.uploader.destroy(`portfolio_profiles/${match[1]}`)
    } catch (err) {
      console.error('Cloudinary delete failed:', err)
    }
  }

  await prisma.profile.update({
    where: { userId },
    data: { photoUrl: null },
  })

  return { message: 'Photo deleted' }
}