import express from 'express'
import cors from 'cors'
import authRoutes from './modules/auth/auth.routes'

const app = express()

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(express.json())

// Health check
app.get('/', (_req, res) => res.json({ ok: true }))

// Routes
app.use('/api/superadmin', authRoutes)

export default app