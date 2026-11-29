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

// ─────────────────────────────────────────────
// AUTH ROUTES (both superadmin + user login)
// ─────────────────────────────────────────────
// authRoutes contains:
//   POST /superadmin/login  → /api/superadmin/login
//   POST /login             → /api/login           ← user login
//   POST /change-password   → /api/change-password
app.use('/api', authRoutes)

// ─────────────────────────────────────────────
// SUPERADMIN ROUTES (users, stats, themes)
// ─────────────────────────────────────────────
// superadminRoutes contains:
//   /users  → /api/superadmin/users
//   /stats  → /api/superadmin/stats
//   /themes → /api/superadmin/themes
app.use('/api/superadmin', superadminRoutes)

export default app