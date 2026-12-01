import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { checkPassword } from '../lib/passwordRules.js'

const router = Router()

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.union([z.literal(''), z.string().email('Enter a valid email')]).optional(),
  password: z.string().min(8, 'Password must be at least 8 characters').max(72, 'Password is too long'),
  business: z.string().trim().min(2, 'Please enter your business name'),
  city: z.string().trim().min(2, 'Please enter your city'),
  type: z.enum(['Distributor', 'Retailer']),
}).superRefine((d, ctx) => {
  // letter + number, not a common password, not the phone number
  const problem = checkPassword(d.password, { phone: d.phone })
  if (problem) ctx.addIssue({ code: 'custom', path: ['password'], message: problem })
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
  mustChangePassword: u.mustChangePassword,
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

// "Forgot password?": the person sends their phone number. We only mark the account.
// The owner / manager then creates a temporary password from the Users page and sends it on WhatsApp.
// The answer is always the same, so nobody can use this to find out which numbers are registered.
const forgotSchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
})

router.post('/forgot', async (req, res) => {
  const parsed = forgotSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })

  const user = await prisma.user.findUnique({ where: { phone: parsed.data.phone } })
  if (user && user.status !== 'DISABLED') {
    await prisma.user.update({ where: { id: user.id }, data: { resetRequestedAt: new Date() } })
  }
  res.json({ ok: true })
})

// A logged-in person chooses a new password (needed after a temporary password).
const changeSchema = z.object({
  currentPassword: z.string().min(1, 'Enter your current (temporary) password'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters').max(72, 'New password is too long'),
})

router.post('/change-password', async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Please log in' })

  const parsed = changeSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data

  const ok = await bcrypt.compare(d.currentPassword, req.user.passwordHash)
  if (!ok) return res.status(400).json({ error: 'The current password is wrong' })
  const problem = checkPassword(d.newPassword, { phone: req.user.phone })
  if (problem) return res.status(400).json({ error: problem })
  if (d.newPassword === d.currentPassword) {
    return res.status(400).json({ error: 'The new password must be different from the old one' })
  }

  const updated = await prisma.user.update({
    where: { id: req.user.id },
    data: {
      passwordHash: await bcrypt.hash(d.newPassword, 10),
      mustChangePassword: false,
      resetRequestedAt: null,
    },
  })
  res.json({ user: publicUser(updated) })
})

router.post('/logout', (_req, res) => {
  res.clearCookie('token')
  res.json({ ok: true })
})

router.get('/me', (req, res) => {
  res.json({ user: req.user ? publicUser(req.user) : null })
})

export default router