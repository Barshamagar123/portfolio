import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {prisma} from '../../config/prisma'
export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) throw new Error('INVALID_CREDENTIALS')

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) throw new Error('INVALID_CREDENTIALS')

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
      mustChangePassword: user.mustChangePassword,
    },
    process.env.JWT_SECRET!,
    { expiresIn: '24h' }
  )

  return {
    token,
    role: user.role,
    mustChangePassword: user.mustChangePassword,
    email: user.email,
  }
}