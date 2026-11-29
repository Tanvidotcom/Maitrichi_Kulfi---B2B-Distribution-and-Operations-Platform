import { Router } from 'express'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import crypto from 'node:crypto'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'
import { checkPassword } from '../lib/passwordRules.js'

const router = Router()

// Only these fields are ever sent to the browser. The password is never included.
const safeFields = {
  id: true, name: true, phone: true, email: true, business: true,
  city: true, type: true, status: true, gst: true, createdAt: true,
  resetRequestedAt: true,
}

// ADMIN + MANAGER: list distributors and retailers (role USER only).
// Optional filters: /api/users?type=DISTRIBUTOR   /api/users?status=PENDING
router.get('/', requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const where = { role: 'USER' }

  const type = String(req.query.type ?? '').toUpperCase()
  if (['DISTRIBUTOR', 'RETAILER'].includes(type)) where.type = type

  const status = String(req.query.status ?? '').toUpperCase()
  if (['PENDING', 'APPROVED', 'DISABLED'].includes(status)) where.status = status

  const users = await prisma.user.findMany({
    where,
    select: safeFields,
    orderBy: { createdAt: 'desc' },
  })
  res.json(users)
})

const statusSchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'DISABLED']),
})

// ADMIN + MANAGER: approve / disable / re-enable a user.
// Only normal users (role USER) can be changed, so a Manager can never touch an Admin.
router.patch('/:id/status', requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'User not found' })

  const parsed = statusSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid status' })

  const user = await prisma.user.findUnique({ where: { id } })
  if (!user || user.role !== 'USER') return res.status(404).json({ error: 'User not found' })

  const updated = await prisma.user.update({
    where: { id },
    data: { status: parsed.data.status },
    select: safeFields,
  })
  res.json(updated)
})

// Letters and numbers that are easy to read (no 0/O, 1/l/I)
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
const makeTempPassword = (length = 10) =>
  Array.from({ length }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join('')

// ADMIN + MANAGER: make a TEMPORARY password for a user who forgot theirs.
// The password is shown once on the screen. The user must choose their own at the next login.
router.post('/:id/reset-password', requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'User not found' })

  const user = await prisma.user.findUnique({ where: { id } })
  if (!user || user.role !== 'USER') return res.status(404).json({ error: 'User not found' })

  const tempPassword = makeTempPassword()
  const updated = await prisma.user.update({
    where: { id },
    data: {
      passwordHash: await bcrypt.hash(tempPassword, 10),
      mustChangePassword: true,
      resetRequestedAt: null,
    },
    select: safeFields,
  })
  res.set('Cache-Control', 'no-store')
  res.json({ user: updated, tempPassword })
})

const franchiseSchema = z.object({
  name: z.string().trim().min(2, 'Please enter the name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  business: z.string().trim().min(2, 'Please enter the franchise name'),
  city: z.string().trim().min(2, 'Please enter the city'),
})

// ADMIN only: create a login for a franchise owner. It is approved straight away.
router.post('/franchise', requireRole('ADMIN'), async (req, res) => {
  const parsed = franchiseSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data
  const problem = checkPassword(d.password, { phone: d.phone })
  if (problem) return res.status(400).json({ error: problem })

  const exists = await prisma.user.findUnique({ where: { phone: d.phone } })
  if (exists) return res.status(409).json({ error: 'This phone number is already registered' })

  const created = await prisma.user.create({
    data: {
      name: d.name,
      phone: d.phone,
      passwordHash: await bcrypt.hash(d.password, 10),
      role: 'FRANCHISE',
      status: 'APPROVED',
      business: d.business,
      city: d.city,
    },
    select: safeFields,
  })
  res.status(201).json({ ...created, role: 'FRANCHISE' })
})

export default router
