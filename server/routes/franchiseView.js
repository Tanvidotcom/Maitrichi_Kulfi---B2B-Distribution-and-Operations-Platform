import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

const todayIST = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
const toDay = (s) => new Date(`${s}T00:00:00.000Z`)
const dayString = (d) => d.toISOString().slice(0, 10)

// Builds the dashboard numbers for ONE franchise login over the last N days.
// Read-only: nothing in this file writes to the database.
async function buildDashboard(userId, days) {
  const franchise = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, phone: true, business: true, city: true },
  })

  const from = toDay(todayIST())
  from.setUTCDate(from.getUTCDate() - (days - 1))

  const rows = await prisma.franchiseClosing.findMany({
    where: { userId, date: { gte: from } },
    include: { product: { select: { name: true, nameMr: true, price: true, img: true } } },
    orderBy: { date: 'asc' },
  })

  // Per product: sold and received are added up over the days.
  // "Left" is the number from the most recent day that product was saved.
  const perProduct = new Map()
  const perDay = new Map()
  for (const r of rows) {
    const p = perProduct.get(r.productId) ?? {
      productId: r.productId,
      name: r.product.name,
      nameMr: r.product.nameMr,
      img: r.product.img,
      price: r.product.price,
      received: 0,
      sold: 0,
      leftQty: 0,
      lastDate: null,
      daysSaved: 0,
    }
    p.received += r.received
    p.sold += r.sold
    p.daysSaved += 1
    p.leftQty = r.leftQty
    p.lastDate = dayString(r.date)
    perProduct.set(r.productId, p)

    const key = dayString(r.date)
    const d = perDay.get(key) ?? { date: key, received: 0, sold: 0, leftQty: 0, salesValue: 0 }
    d.received += r.received
    d.sold += r.sold
    d.leftQty += r.leftQty
    d.salesValue += r.sold * r.product.price
    perDay.set(key, d)
  }

    const products = [...perProduct.values()].map((p) => {
    // Simple placeholder: average sold per SAVED day, not per calendar day.
    const avgDailySold = p.daysSaved ? p.sold / p.daysSaved : 0
    return {
      ...p,
      salesValue: p.sold * p.price,
      stockValue: p.leftQty * p.price,
      avgDailySold: Math.round(avgDailySold * 10) / 10,
      // Whole days of stock left. null = no sales yet, so we can't predict.
      daysLeft: avgDailySold > 0 ? Math.floor(p.leftQty / avgDailySold) : null,
    }
  })

  const totals = products.reduce(
    (t, p) => ({
      received: t.received + p.received,
      sold: t.sold + p.sold,
      leftQty: t.leftQty + p.leftQty,
      salesValue: t.salesValue + p.salesValue,
      stockValue: t.stockValue + p.stockValue,
    }),
    { received: 0, sold: 0, leftQty: 0, salesValue: 0, stockValue: 0 },
  )

  return {
    franchise,
    days,
    from: dayString(from),
    to: todayIST(),
    lastClosingDate: rows.length ? dayString(rows[rows.length - 1].date) : null,
    totals,
    products,
    daily: [...perDay.values()].reverse(), // newest day first
  }
}

const readDays = (q) => Math.min(30, Math.max(1, parseInt(q, 10) || 7))

// FRANCHISE: my own dashboard. It always uses the logged-in user's id.
router.get('/me', requireRole('FRANCHISE'), async (req, res) => {
  res.json(await buildDashboard(req.user.id, readDays(req.query.days)))
})

// ADMIN only: every franchise login, with the date of its last saved closing.
router.get('/list', requireRole('ADMIN'), async (_req, res) => {
  const franchises = await prisma.user.findMany({
    where: { role: 'FRANCHISE' },
    select: { id: true, name: true, phone: true, business: true, city: true, status: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  })
  const last = await prisma.franchiseClosing.groupBy({ by: ['userId'], _max: { date: true } })
  const lastBy = new Map(last.map((l) => [l.userId, l._max.date]))
  res.json(
    franchises.map((f) => ({
      ...f,
      lastClosingDate: lastBy.get(f.id) ? dayString(lastBy.get(f.id)) : null,
    })),
  )
})

// ADMIN only: one franchise's dashboard, view only.
router.get('/:id', requireRole('ADMIN'), async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Franchise not found' })
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user || user.role !== 'FRANCHISE') return res.status(404).json({ error: 'Franchise not found' })
  res.json(await buildDashboard(id, readDays(req.query.days)))
})

export default router
