import { prisma } from '../../../config/prisma'

import cloudinary from '../../../config/cloudinary'

// Check whether the minimum profile information is complete
function checkProfileComplete(profile: {
  fullName: string | null
  bio: string | null
}) {
  return Boolean(
    profile.fullName?.trim() &&
    profile.bio?.trim()
  )
}

// GET PROFILE
export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
    },
  })

  if (!user) throw new Error('USER_NOT_FOUND')

  const p = user.profile

  const profileData = {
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

  return {
    ...profileData,
    isProfileComplete: checkProfileComplete({
      fullName: profileData.fullName,
      bio: profileData.bio,
    }),
  }
}

// UPDATE PROFILE
export async function updateProfile(
  userId: string,
  data: {
    fullName?: string
    age?: number | null
    location?: string
    languages?: string[]
    bio?: string
    phone?: string
    resumeUrl?: string | null
  }
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) throw new Error('USER_NOT_FOUND')

  if (data.age !== undefined && data.age !== null) {
    if (data.age < 13 || data.age > 120) {
      throw new Error('INVALID_AGE')
    }
  }

  if (
    data.resumeUrl &&
    !data.resumeUrl.startsWith('http://') &&
    !data.resumeUrl.startsWith('https://')
  ) {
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
    ...profile,
    email: user.email,
    username: user.username,
    isProfileComplete: checkProfileComplete({
      fullName: profile.fullName,
      bio: profile.bio,
    }),
  }
}

// UPLOAD PROFILE PHOTO
export async function uploadProfilePhoto(
  userId: string,
  fileBuffer: Buffer
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) throw new Error('USER_NOT_FOUND')

  return new Promise<{ photoUrl: string }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'portfolio/profiles',
        resource_type: 'image',
      },
      async (error, result) => {
        if (error || !result) {
          return reject(new Error('UPLOAD_FAILED'))
        }

        try {
          const profile = await prisma.profile.upsert({
            where: { userId },
            update: {
              photoUrl: result.secure_url,
            },
            create: {
              userId,
              photoUrl: result.secure_url,
            },
          })

          resolve({ photoUrl: profile.photoUrl! })
        } catch (err) {
          reject(err)
        }
      }
    )

    stream.end(fileBuffer)
  })
}

// DELETE PROFILE PHOTO
export async function deleteProfilePhoto(userId: string) {
  const profile = await prisma.profile.findUnique({
    where: { userId },
  })

  if (!profile?.photoUrl) {
    throw new Error('NO_PHOTO')
  }

  const urlParts = profile.photoUrl.split('/')
  const fileName = urlParts[urlParts.length - 1]
  const publicId = `portfolio/profiles/${fileName.split('.')[0]}`

  await cloudinary.uploader.destroy(publicId)

  await prisma.profile.update({
    where: { userId },
    data: {
      photoUrl: null,
    },
  })

  return { message: 'Photo deleted successfully' }
}
