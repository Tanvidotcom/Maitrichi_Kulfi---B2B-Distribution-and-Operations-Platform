import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// Today's date in India as YYYY-MM-DD.
const todayIST = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
// A YYYY-MM-DD string -> the Date we store (the column only keeps the day).
const toDay = (s) => new Date(`${s}T00:00:00.000Z`)

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must look like 2026-11-18')

// ---------------------------------------------------------------
// FRANCHISE only. Every query below uses req.user.id, so a franchise
// login can only ever see and save its OWN numbers. Managers and
// other roles get "Not allowed" from requireRole.
// ---------------------------------------------------------------

// GET /api/franchise/closing?date=YYYY-MM-DD
// Every active product with that day's saved numbers (zeros if nothing saved yet).
router.get('/closing', requireRole('FRANCHISE'), async (req, res) => {
  const parsedDate = dateSchema.safeParse(req.query.date ?? todayIST())
  if (!parsedDate.success) return res.status(400).json({ error: parsedDate.error.issues[0].message })
  const date = parsedDate.data

  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { id: 'asc' },
    select: { id: true, name: true, nameMr: true, weight: true, img: true, price: true },
  })
  const saved = await prisma.franchiseClosing.findMany({
    where: { userId: req.user.id, date: toDay(date) },
  })
  const byProduct = new Map(saved.map((s) => [s.productId, s]))

  res.json({
    date,
    entries: products.map((p) => {
      const s = byProduct.get(p.id)
      return {
        productId: p.id,
        name: p.name,
        nameMr: p.nameMr,
        weight: p.weight,
        img: p.img,
        price: p.price,
        received: s?.received ?? 0,
        sold: s?.sold ?? 0,
        leftQty: s?.leftQty ?? 0,
        saved: Boolean(s),
      }
    }),
  })
})

const number = z.number().int().min(0, 'Numbers cannot be negative').max(100000, 'Number is too large')

const saveSchema = z.object({
  date: dateSchema,
  entries: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        received: number,
        sold: number,
        leftQty: number,
      }),
    )
    .min(1, 'Nothing to save')
    .max(200),
})

// PUT /api/franchise/closing
// One row per product per day. Saving the same day again updates that row.
router.put('/closing', requireRole('FRANCHISE'), async (req, res) => {
  const parsed = saveSchema.safeParse(req.body ?? {})
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const { date, entries } = parsed.data

  if (date > todayIST()) {
    return res.status(400).json({ error: 'You cannot save a closing for a future date' })
  }

  // If a product appears twice, the last one wins.
  const byProduct = new Map(entries.map((e) => [e.productId, e]))
  const ids = [...byProduct.keys()]
  const found = await prisma.product.count({ where: { id: { in: ids } } })
  if (found !== ids.length) return res.status(400).json({ error: 'One of the products was not found' })

  const day = toDay(date)
  await prisma.$transaction(
    [...byProduct.values()].map((e) =>
      prisma.franchiseClosing.upsert({
        where: { userId_productId_date: { userId: req.user.id, productId: e.productId, date: day } },
        update: { received: e.received, sold: e.sold, leftQty: e.leftQty },
        create: {
          userId: req.user.id,
          productId: e.productId,
          date: day,
          received: e.received,
          sold: e.sold,
          leftQty: e.leftQty,
        },
      }),
    ),
  )

  res.json({ ok: true, saved: byProduct.size })
})

export default router
