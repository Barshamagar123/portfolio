import { Response, NextFunction } from 'express'
import { AuthRequest } from './auth.middleware'

export function requireSuperadmin(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  if (req.user?.role !== 'SUPERADMIN') {
    return res.status(403).json({ error: 'Forbidden: superadmin only' })
  }
  next()
}

export function requireUser(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  if (req.user?.role !== 'USER') {
    return res.status(403).json({ error: 'Forbidden: user only' })
  }
  next()
}