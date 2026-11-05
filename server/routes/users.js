import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// Only these fields are ever sent to the browser. The password is never included.
const safeFields = {
  id: true, name: true, phone: true, email: true, business: true,
  city: true, type: true, status: true, gst: true, createdAt: true,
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

export default router
