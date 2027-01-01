import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { rateLimit } from 'express-rate-limit'
import authRouter from './routes/auth.js'

const allowedOrigins = (process.env.CLIENT_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

const app = express()

app.disable('x-powered-by')
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
      return
    }
    callback(new Error('Origin is not allowed by CORS.'))
  },
}))
app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_request, response) => {
  const databaseConnected = mongoose.connection.readyState === 1
  response.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  })
})

app.use('/api/auth', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many account requests. Please try again later.' },
}))
app.use('/api/auth', authRouter)

app.use((error, _request, response, _next) => {
  if (error.message === 'Origin is not allowed by CORS.') {
    response.status(403).json({ error: error.message })
    return
  }
  if (error instanceof SyntaxError && 'body' in error) {
    response.status(400).json({ error: 'Request body must contain valid JSON.' })
    return
  }
  console.error('API request failed:', error.message)
  response.status(500).json({ error: 'An unexpected server error occurred.' })
})

export default app
