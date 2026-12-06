import express from 'express'
import cors from 'cors'
import authRoutes from './modules/auth/auth.routes'
import superadminRoutes from './modules/superadmin/superadmin.routes'
import userRoutes from './modules/user/user.routes'
import publicRoutes from './modules/public/public.routes'   // ← ADD

import {auth} from './middleware/auth.middleware'
import { requireUser } from './middleware/role.middleware'
const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())

// Health check
app.get('/', (_req, res) => res.json({ ok: true }))


app.use('/api', authRoutes)


app.use('/api/superadmin', superadminRoutes)
app.use('/api/user', auth, requireUser, userRoutes)
app.use('/api/public', publicRoutes)   // ← ADD

export default app