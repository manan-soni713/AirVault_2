import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    companyName: user.companyName,
    role: user.role,
  }
}

function issueToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '8h' })
}

router.post('/register', async (request, response, next) => {
  const { name, companyName, email, password } = request.body || {}
  if (![name, companyName, email, password].every((value) => typeof value === 'string')) {
    response.status(400).json({ error: 'Name, business name, email and password are required.' })
    return
  }
  if (name.trim().length < 2 || name.trim().length > 100 ||
      companyName.trim().length < 2 || companyName.trim().length > 160) {
    response.status(400).json({ error: 'Name must be 2–100 characters and business name 2–160 characters.' })
    return
  }
  if (email.length > 254 || !emailPattern.test(email.trim())) {
    response.status(400).json({ error: 'Enter a valid email address.' })
    return
  }
  if (password.length < 8 || password.length > 128) {
    response.status(400).json({ error: 'Password must be between 8 and 128 characters.' })
    return
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12)
    const user = await User.create({
      name: name.trim(),
      companyName: companyName.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
    })
    response.status(201).json({ user: publicUser(user), token: issueToken(user) })
  } catch (error) {
    if (error?.code === 11000) {
      response.status(409).json({ error: 'An account with that email address already exists.' })
      return
    }
    next(error)
  }
})

router.post('/login', async (request, response, next) => {
  const { email, password } = request.body || {}
  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    response.status(400).json({ error: 'Email and password are required.' })
    return
  }
  if (email.length > 254 || password.length > 128) {
    response.status(400).json({ error: 'Email or password is too long.' })
    return
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+passwordHash')
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      response.status(401).json({ error: 'Email or password is incorrect.' })
      return
    }
    response.json({ user: publicUser(user), token: issueToken(user) })
  } catch (error) {
    next(error)
  }
})

router.get('/me', requireAuth, async (request, response, next) => {
  try {
    const user = await User.findById(request.auth.sub)
    if (!user) {
      response.status(401).json({ error: 'This account is no longer available.' })
      return
    }
    response.json({ user: publicUser(user) })
  } catch (error) {
    next(error)
  }
})

export default router
