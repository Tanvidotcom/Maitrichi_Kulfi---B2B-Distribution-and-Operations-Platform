import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

export const createSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  city: z.string().trim().min(2, 'Please enter your city'),
  message: z.string().trim().max(1000, 'Message is too long').default(''),
  type: z.enum(['Distributor', 'Retailer', 'Franchise']).default('Retailer'),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        qty: z.number().int().min(1).max(10000),
      }),
    )
    .max(50)
    .default([]),
})

const titleCase = (s) => (s ? s.charAt(0) + s.slice(1).toLowerCase() : undefined)

// PUBLIC (cart sends it while logged in; the franchise form will send it without login).
// Prices are read from the database, never trusted from the browser.
router.post('/', async (req, res) => {
  const body = { ...(req.body ?? {}) }

  // Logged-in users: fill missing details from their account.
  if (req.user) {
    body.name ??= req.user.name
    body.phone ??= req.user.phone
    body.city ??= req.user.city ?? 'Not given'
    body.type ??= titleCase(req.user.type)
  }

  const parsed = createSchema.safeParse(body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data

  // Merge duplicate product lines, then load real prices.
  const qtyById = new Map()
  for (const i of d.items) qtyById.set(i.productId, (qtyById.get(i.productId) ?? 0) + i.qty)
  const ids = [...qtyById.keys()]

  const products = ids.length
    ? await prisma.product.findMany({ where: { id: { in: ids }, active: true } })
    : []
  if (products.length !== ids.length) {
    return res.status(400).json({ error: 'Some products in your cart are no longer available' })
  }

  const inquiry = await prisma.inquiry.create({
    data: {
      userId: req.user?.id ?? null,
      name: d.name,
      phone: d.phone,
      city: d.city,
      message: d.message,
      type: d.type,
      items: {
        create: products.map((p) => ({ productId: p.id, qty: qtyById.get(p.id), price: p.price })),
      },
    },
  })
  res.status(201).json({ ok: true, id: inquiry.id })
})

// ADMIN / MANAGER: inbox
router.get('/', requireRole('ADMIN', 'MANAGER'), async (_req, res) => {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: { select: { name: true } } } } },
  })
  res.json(inquiries)
})

const statusSchema = z.object({ status: z.enum(['NEW', 'CONTACTED', 'CLOSED']) })

router.patch('/:id/status', requireRole('ADMIN', 'MANAGER'), async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Inquiry not found' })
  const parsed = statusSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid status' })
  const exists = await prisma.inquiry.findUnique({ where: { id } })
  if (!exists) return res.status(404).json({ error: 'Inquiry not found' })
  const updated = await prisma.inquiry.update({ where: { id }, data: { status: parsed.data.status } })
  res.json(updated)
})

export default router