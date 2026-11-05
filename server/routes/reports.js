import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// Admin and Manager only.
router.use(requireRole('ADMIN', 'MANAGER'))

// ---------- Dates (India time) ----------
// The server may run in another time zone, so we work out "today" and "this month"
// in India time (UTC+5:30) ourselves.
const IST = 330 * 60 * 1000
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = (n) => String(n).padStart(2, '0')

// today's date in India as text, e.g. "2026-11-05"
const todayText = () => new Date(Date.now() + IST).toISOString().slice(0, 10)

// the moment when a given India date begins (midnight India time)
const midnightIndia = (y, m, d = 1) => new Date(Date.UTC(y, m, d) - IST)

// the year and month (0-11) it is right now in India
const nowIndia = () => {
  const d = new Date(Date.now() + IST)
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() }
}

// "2026-11" for a moment in time, in India time
const monthKey = (date) => {
  const d = new Date(date.getTime() + IST)
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`
}

// Same rule as the Stock page: ok / low / critical
const statusOf = (qty, minQty) =>
  qty >= minQty ? 'ok' : qty >= minQty * 0.7 ? 'low' : 'critical'

// Goods count as "sold" once they have left the factory (in transit or delivered).
const SOLD = ['IN_TRANSIT', 'DELIVERED']

// ---------- GET /api/reports/summary  (Dashboard numbers) ----------
router.get('/summary', async (_req, res) => {
  const { y, m } = nowIndia()
  const todayStart = midnightIndia(y, m, new Date(Date.now() + IST).getUTCDate())
  const monthStart = midnightIndia(y, m)
  const attendanceDay = new Date(`${todayText()}T00:00:00.000Z`)

  const [
    todayDispatches, inTransit, newInquiries, stockRows,
    workersPresent, workersTotal, distributors, retailers, pendingApprovals, monthItems,
  ] = await Promise.all([
    prisma.dispatch.count({ where: { createdAt: { gte: todayStart } } }),
    prisma.dispatch.count({ where: { status: 'IN_TRANSIT' } }),
    prisma.inquiry.count({ where: { status: 'NEW' } }),
    prisma.stock.findMany({ include: { product: { select: { name: true, active: true } } } }),
    prisma.attendance.count({ where: { date: attendanceDay, present: true, worker: { active: true } } }),
    prisma.worker.count({ where: { active: true } }),
    prisma.user.count({ where: { role: 'USER', type: 'DISTRIBUTOR', status: 'APPROVED' } }),
    prisma.user.count({ where: { role: 'USER', type: 'RETAILER', status: 'APPROVED' } }),
    prisma.user.count({ where: { role: 'USER', status: 'PENDING' } }),
    prisma.dispatchItem.findMany({
      where: { dispatch: { status: { in: SOLD }, dispatchedAt: { gte: monthStart } } },
      select: { qty: true, price: true },
    }),
  ])

  const stocks = stockRows.filter((s) => s.product.active)
  const lowStock = stocks
    .map((s) => ({
      id: s.productId, name: s.product.name, qty: s.qty, minQty: s.minQty,
      status: statusOf(s.qty, s.minQty),
    }))
    .filter((s) => s.status !== 'ok')

  res.json({
    todayDispatches,
    inTransit,
    newInquiries,
    skus: stocks.length,
    lowStock,
    lowCount: lowStock.length,
    workersPresent,
    workersTotal,
    distributors,
    retailers,
    pendingApprovals,
    monthRevenue: monthItems.reduce((sum, i) => sum + i.qty * i.price, 0),
  })
})

// ---------- GET /api/reports/sales?period=month|quarter|year  (Reports page + dashboard charts) ----------
// "Sales" here means the value of goods dispatched: quantity x the price saved on each dispatch item.
router.get('/sales', async (req, res) => {
  const period = ['month', 'quarter', 'year'].includes(req.query.period) ? req.query.period : 'month'
  const monthsInPeriod = { month: 1, quarter: 3, year: 12 }[period]

  const { y, m } = nowIndia()
  const yearStart = midnightIndia(y, m - 11) // 12 months including this one
  const periodStart = midnightIndia(y, m - (monthsInPeriod - 1))

  const items = await prisma.dispatchItem.findMany({
    where: { dispatch: { status: { in: SOLD }, dispatchedAt: { gte: yearStart } } },
    select: {
      qty: true,
      price: true,
      product: { select: { name: true } },
      dispatch: { select: { dispatchedAt: true } },
    },
  })

  // 12 months, oldest first, every month present (zero if nothing was dispatched)
  const series = []
  for (let i = 11; i >= 0; i--) {
    const d = new Date(Date.UTC(y, m - i, 1))
    series.push({
      key: `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`,
      month: MONTHS[d.getUTCMonth()],
      sales: 0,
    })
  }
  const byKey = new Map(series.map((s) => [s.key, s]))

  let revenue = 0
  let units = 0
  const perProduct = new Map()

  for (const it of items) {
    const when = it.dispatch.dispatchedAt
    const value = it.qty * it.price
    const row = byKey.get(monthKey(when))
    if (row) row.sales += value

    if (when >= periodStart) {
      revenue += value
      units += it.qty
      perProduct.set(it.product.name, (perProduct.get(it.product.name) ?? 0) + it.qty)
    }
  }

  const peak = series.reduce((best, s) => (s.sales > best.sales ? s : best), series[0])

  res.json({
    period,
    revenue,
    units,
    avgMonthly: Math.round(revenue / monthsInPeriod),
    peakMonth: peak.sales > 0 ? { month: peak.month, sales: peak.sales } : null,
    monthly: series.map(({ month, sales }) => ({ month, sales })),
    products: [...perProduct.entries()]
      .map(([name, count]) => ({ name, units: count }))
      .sort((a, b) => b.units - a.units),
  })
})

export default router