import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// Everything here is for Admin and Manager only.
// Some parts below are narrowed to Admin only (salary, adding, removing).
router.use(requireRole('ADMIN', 'MANAGER'))

// "2026-11-05"  ->  a date we can save (midnight, UTC)
const dayOf = (text) => new Date(`${text}T00:00:00.000Z`)

const dateText = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must look like 2026-11-05')
  .refine((s) => !Number.isNaN(dayOf(s).getTime()), 'That date is not valid')

// GET /api/workers?date=2026-11-05
// Active workers, each with that day's attendance (or null if not marked yet).
// The hourly wage is sent ONLY to the Admin. The Manager never receives it.
router.get('/', async (req, res) => {
  const parsed = dateText.safeParse(req.query.date)
  if (!parsed.success) return res.status(400).json({ error: 'Send ?date=YYYY-MM-DD' })
  const date = dayOf(parsed.data)
  const isAdmin = req.user.role === 'ADMIN'

  const workers = await prisma.worker.findMany({
    where: { active: true },
    orderBy: { id: 'asc' },
    include: { attendance: { where: { date } } },
  })

  res.json(
    workers.map((w) => ({
      id: w.id,
      name: w.name,
      phone: w.phone,
      type: w.type,
      ...(isAdmin ? { hourlyWage: w.hourlyWage } : {}),
      today: w.attendance[0]
        ? { present: w.attendance[0].present, hours: w.attendance[0].hours }
        : null,
    })),
  )
})

// GET /api/workers/payroll?month=2026-11      (ADMIN ONLY)
// Per worker: days present, total hours, and hours x hourly wage.
router.get('/payroll', requireRole('ADMIN'), async (req, res) => {
  const m = /^(\d{4})-(\d{2})$/.exec(String(req.query.month ?? ''))
  if (!m || Number(m[2]) < 1 || Number(m[2]) > 12) {
    return res.status(400).json({ error: 'Send ?month=YYYY-MM' })
  }
  const year = Number(m[1])
  const month = Number(m[2])
  const start = new Date(Date.UTC(year, month - 1, 1))
  const end = new Date(Date.UTC(year, month, 1))

  const workers = await prisma.worker.findMany({
    orderBy: { id: 'asc' },
    include: { attendance: { where: { present: true, date: { gte: start, lt: end } } } },
  })

  const rows = workers
    // removed workers only show if they worked this month
    .filter((w) => w.active || w.attendance.length > 0)
    .map((w) => {
      const hours = w.attendance.reduce((sum, a) => sum + a.hours, 0)
      return {
        id: w.id,
        name: w.name,
        type: w.type,
        hourlyWage: w.hourlyWage,
        days: w.attendance.length,
        hours: Math.round(hours * 100) / 100,
        total: Math.round(hours * w.hourlyWage),
      }
    })

  res.json({
    month: `${m[1]}-${m[2]}`,
    rows,
    grandTotal: rows.reduce((sum, r) => sum + r.total, 0),
  })
})

const workerSchema = z.object({
  name: z.string().trim().min(2, 'Enter the worker name').max(100),
  phone: z.string().trim().max(15).optional(),
  type: z.enum(['OPERATOR', 'LABOURER']),
  hourlyWage: z
    .number('Hourly wage must be a number')
    .int('Hourly wage must be a whole number')
    .min(1, 'Hourly wage must be more than 0')
    .max(5000, 'Hourly wage is too high'),
})

// POST /api/workers   (ADMIN ONLY) add a worker
router.post('/', requireRole('ADMIN'), async (req, res) => {
  const parsed = workerSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data

  const w = await prisma.worker.create({
    data: { name: d.name, phone: d.phone || null, type: d.type, hourlyWage: d.hourlyWage },
  })
  res.status(201).json({
    id: w.id, name: w.name, phone: w.phone, type: w.type, hourlyWage: w.hourlyWage, today: null,
  })
})

// PATCH /api/workers/:id   (ADMIN ONLY) remove a worker (we never delete, we just turn "active" off)
router.patch('/:id', requireRole('ADMIN'), async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Worker not found' })

  const parsed = z.object({ active: z.boolean() }).safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Send {"active": true or false}' })

  const found = await prisma.worker.findUnique({ where: { id } })
  if (!found) return res.status(404).json({ error: 'Worker not found' })

  await prisma.worker.update({ where: { id }, data: { active: parsed.data.active } })
  res.json({ ok: true })
})

const attendanceSchema = z.object({
  date: dateText,
  present: z.boolean(),
  hours: z.number('Hours must be a number').min(0).max(24, 'Hours cannot be more than 24'),
})

// PUT /api/workers/:id/attendance   (ADMIN + MANAGER)
// Marking the same worker on the same day twice just updates the same row.
router.put('/:id/attendance', async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Worker not found' })

  const parsed = attendanceSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data

  const worker = await prisma.worker.findUnique({ where: { id } })
  if (!worker || !worker.active) return res.status(404).json({ error: 'Worker not found' })

  const date = dayOf(d.date)
  const data = { present: d.present, hours: d.present ? d.hours : 0 }

  const row = await prisma.attendance.upsert({
    where: { workerId_date: { workerId: id, date } },
    update: data,
    create: { workerId: id, date, ...data },
  })
  res.json({ present: row.present, hours: row.hours })
})

export default router