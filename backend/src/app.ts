import express from 'express'
import cors from 'cors'
import authRoutes from './modules/auth/auth.routes'
import superadminRoutes from './modules/superadmin/superadmin.routes'
const app = express()

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())

// Health check
app.get('/', (_req, res) => res.json({ ok: true }))

// Routes
app.use('/api/superadmin', authRoutes)
app.use('/api/superadmin', superadminRoutes)    // → /api/superadmin/users/*

export default app