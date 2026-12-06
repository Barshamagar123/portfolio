import { Response } from 'express'
import { AuthRequest } from '../../../middleware/auth.middleware'
import * as service from './inquiries.service'

// ─────────────────────────────────────────────
// LIST
// ─────────────────────────────────────────────
export async function listHandler(req: AuthRequest, res: Response) {
  try {
    const isRead =
      req.query.isRead === 'true' ? true : req.query.isRead === 'false' ? false : undefined
    const isReplied =
      req.query.isReplied === 'true'
        ? true
        : req.query.isReplied === 'false'
        ? false
        : undefined

    const data = await service.listInquiries(req.user!.userId, { isRead, isReplied })
    return res.json(data)
  } catch (err) {
    console.error('List inquiries error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// GET ONE
// ─────────────────────────────────────────────
export async function getOneHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getInquiry(req.user!.userId, req.params.id)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'INQUIRY_NOT_FOUND')
      return res.status(404).json({ error: 'Inquiry not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// MARK AS READ
// ─────────────────────────────────────────────
export async function markReadHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.markAsRead(req.user!.userId, req.params.id)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'INQUIRY_NOT_FOUND')
      return res.status(404).json({ error: 'Inquiry not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// MARK AS REPLIED
// ─────────────────────────────────────────────
export async function markRepliedHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.markAsReplied(req.user!.userId, req.params.id)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'INQUIRY_NOT_FOUND')
      return res.status(404).json({ error: 'Inquiry not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────────
export async function deleteHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.deleteInquiry(req.user!.userId, req.params.id)
    return res.json(data)
  } catch (err: any) {
    if (err.message === 'INQUIRY_NOT_FOUND')
      return res.status(404).json({ error: 'Inquiry not found' })
    return res.status(500).json({ error: 'Server error' })
  }
}

// ─────────────────────────────────────────────
// UNREAD COUNT
// ─────────────────────────────────────────────
export async function unreadCountHandler(req: AuthRequest, res: Response) {
  try {
    const data = await service.getUnreadCount(req.user!.userId)
    return res.json(data)
  } catch {
    return res.status(500).json({ error: 'Server error' })
  }
}