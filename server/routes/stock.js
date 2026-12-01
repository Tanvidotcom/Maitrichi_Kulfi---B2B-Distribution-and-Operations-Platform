import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// Everything in this file is for Admin and Manager only.
router.use(requireRole('ADMIN', 'MANAGER'))

// Same rule the screen used before: ok / low / critical.
export const statusOf = (qty, minQty) =>
  qty >= minQty ? 'ok' : qty >= minQty * 0.7 ? 'low' : 'critical'

const shape = (p) => {
  const qty = p.stock?.qty ?? 0
  const minQty = p.stock?.minQty ?? 0
  return {
    id: p.id, // product id
    name: p.name,
    nameMr: p.nameMr,
    active: p.active,
    qty,
    minQty,
    unit: p.stock?.unit ?? 'pcs',
    status: statusOf(qty, minQty),
  }
}

// GET /api/stock  ->  every product with its stock and status
router.get('/', async (_req, res) => {
  const products = await prisma.product.findMany({
    include: { stock: true },
    orderBy: { id: 'asc' },
  })
  res.json(products.map(shape))
})

// GET /api/stock/log  ->  the last 30 production entries
router.get('/log', async (_req, res) => {
  const logs = await prisma.productionLog.findMany({
    include: { product: { select: { name: true } } },
    orderBy: { createdAt: 'desc' },
    take: 30,
  })
  res.json(
    logs.map((l) => ({
      id: l.id,
      date: l.createdAt,
      product: l.product.name,
      qty: l.qty,
      supervisor: l.supervisor ?? '',
      note: l.note,
    })),
  )
})

export const productionSchema = z.object({
  productId: z.number().int().positive(),
  qty: z.number().int().min(1, 'Enter a quantity of 1 or more').max(100000, 'Quantity is too large'),
  supervisor: z.string().trim().max(100).default(''),
  note: z.string().trim().max(300).default(''),
})

// POST /api/stock/production  ->  raises stock AND saves a log row, together or not at all
router.post('/production', async (req, res) => {
  const parsed = productionSchema.safeParse(req.body ?? {})
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const { productId, qty, supervisor, note } = parsed.data

  const product = await prisma.product.findUnique({ where: { id: productId } })
  if (!product) return res.status(404).json({ error: 'Product not found' })

  await prisma.$transaction([
    prisma.stock.upsert({
      where: { productId },
      update: { qty: { increment: qty } },
      create: { productId, qty },
    }),
    prisma.productionLog.create({
      data: { productId, qty, supervisor: supervisor || req.user.name, note },
    }),
  ])

  const updated = await prisma.product.findUnique({ where: { id: productId }, include: { stock: true } })
  res.status(201).json(shape(updated))
})

export default router