import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// Everything in this file is for Admin and Manager only.
router.use(requireRole('ADMIN', 'MANAGER'))

// A small error type so we can send a clear message back to the screen.
class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const INCLUDE = {
  distributor: { select: { id: true, name: true, business: true } },
  items: { include: { product: { select: { name: true } } } },
}

const shape = (d) => ({
  id: d.id,
  code: `D${String(d.id).padStart(3, '0')}`,
  destination: d.destination,
  driver: d.driver,
  vehicle: d.vehicle,
  distributor: d.distributor
    ? { id: d.distributor.id, name: d.distributor.name, business: d.distributor.business ?? '' }
    : null,
  status: d.status, // CREATED, IN_TRANSIT or DELIVERED
  date: d.createdAt,
  dispatchedAt: d.dispatchedAt,
  deliveredAt: d.deliveredAt,
  received: d.received,
  damaged: d.damaged,
  cashCollected: d.cashCollected,
  items: d.items.map((i) => ({
    productId: i.productId,
    name: i.product.name,
    qty: i.qty,
    price: i.price,
  })),
})

// GET /api/dispatch  ->  newest first, with their items
router.get('/', async (_req, res) => {
  const list = await prisma.dispatch.findMany({
    include: INCLUDE,
    orderBy: { createdAt: 'desc' },
    take: 100,
  })
  res.json(list.map(shape))
})

// GET /api/dispatch/distributors  ->  approved distributors for the dropdown
router.get('/distributors', async (_req, res) => {
  const list = await prisma.user.findMany({
    where: { type: 'DISTRIBUTOR', status: 'APPROVED' },
    select: { id: true, name: true, business: true, city: true },
    orderBy: { name: 'asc' },
  })
  res.json(list)
})

const createSchema = z.object({
  destination: z.string().trim().min(1, 'Enter a destination').max(200),
  driver: z.string().trim().min(1, 'Enter the driver name').max(100),
  vehicle: z.string().trim().min(1, 'Enter the vehicle number').max(30),
  distributorId: z.number().int().positive().nullish(),
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        qty: z.number().int().min(1, 'Quantity must be 1 or more').max(100000, 'Quantity is too large'),
      }),
    )
    .min(1, 'Add at least one product')
    .max(50),
})

// POST /api/dispatch  ->  saves the dispatch, saves its items with today's price,
// and lowers the stock. All together or not at all.
router.post('/', async (req, res) => {
  const parsed = createSchema.safeParse(req.body ?? {})
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const { destination, driver, vehicle, distributorId, items } = parsed.data

  // If the same product is chosen twice, add the quantities together.
  const wanted = new Map()
  for (const it of items) wanted.set(it.productId, (wanted.get(it.productId) ?? 0) + it.qty)

  try {
    const created = await prisma.$transaction(async (tx) => {
      if (distributorId) {
        const dist = await tx.user.findUnique({ where: { id: distributorId } })
        if (!dist || dist.type !== 'DISTRIBUTOR') throw new HttpError(400, 'Choose a valid distributor')
      }

      const products = await tx.product.findMany({
        where: { id: { in: [...wanted.keys()] } },
        include: { stock: true },
      })
      if (products.length !== wanted.size) throw new HttpError(400, 'One of the products was not found')

      const lines = []
      for (const p of products) {
        const qty = wanted.get(p.id)
        const have = p.stock?.qty ?? 0
        if (have < qty) {
          throw new HttpError(400, `Not enough stock for ${p.name}: ${have} available, ${qty} requested`)
        }
        lines.push({ productId: p.id, qty, price: p.price })
      }

      // Lower the stock. The "gte" check stops two people from taking the same stock at once.
      for (const l of lines) {
        const r = await tx.stock.updateMany({
          where: { productId: l.productId, qty: { gte: l.qty } },
          data: { qty: { decrement: l.qty } },
        })
        if (r.count !== 1) throw new HttpError(400, 'Stock changed while saving. Please try again')
      }

      // The goods leave the factory now, so the dispatch starts as IN_TRANSIT.
      return tx.dispatch.create({
        data: {
          destination,
          driver,
          vehicle,
          distributorId: distributorId ?? null,
          status: 'IN_TRANSIT',
          dispatchedAt: new Date(),
          items: { create: lines },
        },
        include: INCLUDE,
      })
    })
    res.status(201).json(shape(created))
  } catch (e) {
    if (e instanceof HttpError) return res.status(e.status).json({ error: e.message })
    throw e
  }
})

const confirmSchema = z.object({
  received: z.number().int().min(0, 'Received cannot be negative').max(1000000),
  damaged: z.number().int().min(0, 'Damaged cannot be negative').max(1000000),
  cashCollected: z.number().int().min(0, 'Cash cannot be negative').max(100000000),
})

// POST /api/dispatch/:id/confirm  ->  records the delivery check and marks it Delivered
router.post('/:id/confirm', async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: 'Bad dispatch id' })

  const parsed = confirmSchema.safeParse(req.body ?? {})
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })

  const d = await prisma.dispatch.findUnique({ where: { id }, include: { items: true } })
  if (!d) return res.status(404).json({ error: 'Dispatch not found' })
  if (d.status === 'DELIVERED') return res.status(400).json({ error: 'This dispatch is already delivered' })

  const sent = d.items.reduce((sum, i) => sum + i.qty, 0)
  if (parsed.data.received + parsed.data.damaged > sent) {
    return res
      .status(400)
      .json({ error: `Received plus damaged cannot be more than the ${sent} units sent` })
  }

  const updated = await prisma.dispatch.update({
    where: { id },
    data: { status: 'DELIVERED', deliveredAt: new Date(), ...parsed.data },
    include: INCLUDE,
  })
  res.json(shape(updated))
})

export default router
