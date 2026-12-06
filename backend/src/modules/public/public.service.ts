import { prisma } from '../../config/prisma'

// ─────────────────────────────────────────────
// SUBMIT INQUIRY (visitor → user)
// ─────────────────────────────────────────────
export async function submitInquiry(
  username: string,
  data: {
    name: string
    email: string
    phone?: string
    projectType?: string
    subject?: string
    message: string
  }
) {
  // 1. Find user by username
  const user = await prisma.user.findUnique({
    where: { username },
  })
  if (!user) throw new Error('USER_NOT_FOUND')
  if (!user.isPublished) throw new Error('PORTFOLIO_NOT_PUBLISHED')
  if (user.isSuspended) throw new Error('USER_SUSPENDED')

  // 2. Validate
  if (!data.name?.trim()) throw new Error('NAME_REQUIRED')
  if (!data.email?.trim()) throw new Error('EMAIL_REQUIRED')
  if (!data.message?.trim()) throw new Error('MESSAGE_REQUIRED')

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error('INVALID_EMAIL')
  }

  if (data.message.length < 10) throw new Error('MESSAGE_TOO_SHORT')
  if (data.message.length > 2000) throw new Error('MESSAGE_TOO_LONG')
  if (data.name.length > 100) throw new Error('NAME_TOO_LONG')
  if (data.phone && data.phone.length > 20) throw new Error('PHONE_TOO_LONG')
  if (data.projectType && data.projectType.length > 50) throw new Error('PROJECT_TYPE_TOO_LONG')

  // 3. Rate limit — max 3 inquiries per email per hour per user
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
  const recentCount = await prisma.inquiry.count({
    where: {
      userId: user.id,
      email: data.email.toLowerCase(),
      createdAt: { gte: oneHourAgo },
    },
  })
  if (recentCount >= 3) throw new Error('RATE_LIMITED')

  // 4. Create inquiry
  const inquiry = await prisma.inquiry.create({
    data: {
      userId: user.id,
      name: data.name.trim(),
      email: data.email.toLowerCase().trim(),
      phone: data.phone?.trim() || null,
      projectType: data.projectType?.trim() || null,
      message: data.message.trim(),
    },
  })

  // 5. TODO: send email notification to user
  console.log(
    `📬 New inquiry for ${user.email} from ${data.name} <${data.email}>` +
      (data.phone ? ` · ${data.phone}` : '')
  )

  return {
    id: inquiry.id,
    message: 'Inquiry sent successfully',
  }
}