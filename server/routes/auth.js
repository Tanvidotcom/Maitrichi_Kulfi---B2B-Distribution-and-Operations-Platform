import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'

const router = Router()

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.union([z.literal(''), z.string().email('Enter a valid email')]).optional(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  business: z.string().trim().min(2, 'Please enter your business name'),
  city: z.string().trim().min(2, 'Please enter your city'),
  type: z.enum(['Distributor', 'Retailer']),
})

const publicUser = (u) => ({
  id: u.id,
  name: u.name,
  phone: u.phone,
  email: u.email,
  role: u.role,
  status: u.status,
  business: u.business,
  city: u.city,
  type: u.type,
})

// New users start as PENDING. The admin approves them from the Users page.
router.post('/register', async (req, res) => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data

  const exists = await prisma.user.findUnique({ where: { phone: d.phone } })
  if (exists) return res.status(409).json({ error: 'This phone number is already registered' })

  await prisma.user.create({
    data: {
      name: d.name,
      phone: d.phone,
      email: d.email || null,
      passwordHash: await bcrypt.hash(d.password, 10),
      business: d.business,
      city: d.city,
      type: d.type.toUpperCase(),
    },
  })
  res.status(201).json({ ok: true })
})

router.post('/login', async (req, res) => {
  const { phone, password } = req.body ?? {}
  const user = await prisma.user.findUnique({ where: { phone: String(phone ?? '') } })
  const ok = user && (await bcrypt.compare(String(password ?? ''), user.passwordHash))
  if (!ok) return res.status(401).json({ error: 'Wrong phone number or password' })
  if (user.status === 'PENDING') return res.status(403).json({ error: 'Your account is waiting for approval' })
  if (user.status === 'DISABLED') {
    return res.status(403).json({ error: 'This account is disabled. Please contact the factory.' })
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.cookie('token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER),
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
  res.json({ user: publicUser(user) })
})

router.post('/logout', (_req, res) => {
  res.clearCookie('token')
  res.json({ ok: true })
})

router.get('/me', (req, res) => {
  res.json({ user: req.user ? publicUser(req.user) : null })
})

export default router
