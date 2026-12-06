import { prisma } from '../../../config/prisma'

// ─────────────────────────────────────────────
// LIST INQUIRIES
// ─────────────────────────────────────────────
export async function listInquiries(
  userId: string,
  filter?: { isRead?: boolean; isReplied?: boolean }
) {
  const where: any = { userId }
  if (filter?.isRead !== undefined) where.isRead = filter.isRead
  if (filter?.isReplied !== undefined) where.isReplied = filter.isReplied

  const [inquiries, unreadCount, totalCount] = await Promise.all([
    prisma.inquiry.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.inquiry.count({ where: { userId, isRead: false } }),
    prisma.inquiry.count({ where: { userId } }),
  ])

  return {
    count: inquiries.length,
    unreadCount,
    totalCount,
    inquiries: inquiries.map((i) => ({
      id: i.id,
      name: i.name,
      email: i.email,
      phone: i.phone,
      projectType: i.projectType,
      message: i.message,
      isRead: i.isRead,
      isReplied: i.isReplied,
      createdAt: i.createdAt,
    })),
  }
}

// ─────────────────────────────────────────────
// GET ONE INQUIRY
// ─────────────────────────────────────────────
export async function getInquiry(userId: string, inquiryId: string) {
  const inquiry = await prisma.inquiry.findFirst({
    where: { id: inquiryId, userId },
  })
  if (!inquiry) throw new Error('INQUIRY_NOT_FOUND')

  return {
    id: inquiry.id,
    name: inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone,
    projectType: inquiry.projectType,
    message: inquiry.message,
    isRead: inquiry.isRead,
    isReplied: inquiry.isReplied,
    createdAt: inquiry.createdAt,
  }
}

// ─────────────────────────────────────────────
// MARK AS READ
// ─────────────────────────────────────────────
export async function markAsRead(userId: string, inquiryId: string) {
  const inquiry = await prisma.inquiry.findFirst({
    where: { id: inquiryId, userId },
  })
  if (!inquiry) throw new Error('INQUIRY_NOT_FOUND')

  if (inquiry.isRead) return { message: 'Already read' }

  await prisma.inquiry.update({
    where: { id: inquiryId },
    data: { isRead: true },
  })

  return { message: 'Marked as read' }
}

// ─────────────────────────────────────────────
// MARK AS REPLIED
// ─────────────────────────────────────────────
export async function markAsReplied(userId: string, inquiryId: string) {
  const inquiry = await prisma.inquiry.findFirst({
    where: { id: inquiryId, userId },
  })
  if (!inquiry) throw new Error('INQUIRY_NOT_FOUND')

  await prisma.inquiry.update({
    where: { id: inquiryId },
    data: { isReplied: true, isRead: true },
  })

  return { message: 'Marked as replied' }
}

// ─────────────────────────────────────────────
// DELETE INQUIRY
// ─────────────────────────────────────────────
export async function deleteInquiry(userId: string, inquiryId: string) {
  const inquiry = await prisma.inquiry.findFirst({
    where: { id: inquiryId, userId },
  })
  if (!inquiry) throw new Error('INQUIRY_NOT_FOUND')

  await prisma.inquiry.delete({ where: { id: inquiryId } })
  return { message: 'Inquiry deleted', id: inquiryId }
}

// ─────────────────────────────────────────────
// UNREAD COUNT (for dashboard badge)
// ─────────────────────────────────────────────
export async function getUnreadCount(userId: string) {
  const count = await prisma.inquiry.count({
    where: { userId, isRead: false },
  })
  return { unreadCount: count }
}