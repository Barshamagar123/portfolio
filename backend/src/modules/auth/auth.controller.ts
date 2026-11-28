import { Request, Response } from 'express'

import {login} from './auth.services'
export async function loginHandler(req: Request, res: Response) {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' })
    }

    const result = await login(email, password)
    return res.json(result)
  } catch (err: any) {
    if (err.message === 'INVALID_CREDENTIALS') {
      return res.status(401).json({ error: 'Invalid email or password' })
    }
    console.error('Login error:', err)
    return res.status(500).json({ error: 'Server error' })
  }
}