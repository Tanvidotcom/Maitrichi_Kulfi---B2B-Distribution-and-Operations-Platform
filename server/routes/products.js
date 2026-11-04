import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../lib/prisma.js'
import { requireRole } from '../middleware/auth.js'

const router = Router()

// PUBLIC: only active products (this is what the website shows)
router.get('/', async (_req, res) => {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { id: 'asc' },
  })
  res.json(products)
})

// ADMIN + MANAGER: all products, including hidden ones.
// IMPORTANT: this must stay ABOVE the '/:id' route below,
// otherwise the word "admin" is read as a product id and you get "not found".
router.get('/admin/all', requireRole('ADMIN', 'MANAGER'), async (_req, res) => {
  const products = await prisma.product.findMany({ orderBy: { id: 'asc' } })
  res.json(products)
})

// PUBLIC: one product
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Product not found' })
  const product = await prisma.product.findUnique({ where: { id } })
  if (!product || !product.active) return res.status(404).json({ error: 'Product not found' })
  res.json(product)
})

// ---------- Admin only: add, change price, hide ----------

const createSchema = z.object({
  name: z.string().trim().min(2, 'Enter the product name').max(100),
  nameMr: z.string().trim().min(1, 'Enter the Marathi name').max(100),
  category: z.string().trim().min(1, 'Choose a category').max(50),
  flavour: z.string().trim().min(1, 'Enter the flavour').max(50),
  weight: z.string().trim().min(1, 'Enter the weight, for example 80g').max(20),
  price: z
    .number('Price must be a number')
    .int('Price must be a whole number')
    .min(1, 'Price must be more than 0')
    .max(100000, 'Price is too high'),
  description: z.string().trim().min(1, 'Enter the description').max(1000),
  descriptionMr: z.string().trim().min(1, 'Enter the Marathi description').max(1000),
  img: z.string().trim().url('Image link must be a full link starting with https://'),
  badge: z.enum(['bestseller', 'new', 'popular']).nullable().optional(),
})

// For changes: every field is optional, plus "active" to hide / show
const updateSchema = createSchema.partial().extend({
  active: z.boolean().optional(),
})

// "Grand Pista" -> "grand-pista"
const makeSlug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

router.post('/', requireRole('ADMIN'), async (req, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  const d = parsed.data

  const slug = makeSlug(d.name)
  if (!slug) return res.status(400).json({ error: 'Product name must have English letters or numbers' })
  const exists = await prisma.product.findUnique({ where: { slug } })
  if (exists) return res.status(400).json({ error: 'A product with this name already exists' })

  // Also create its stock row (0 in stock, alert below 50)
  const product = await prisma.product.create({
    data: { ...d, badge: d.badge ?? null, slug, stock: { create: { qty: 0, minQty: 50 } } },
  })
  res.status(201).json(product)
})

router.patch('/:id', requireRole('ADMIN'), async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Product not found' })

  const parsed = updateSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message })
  if (Object.keys(parsed.data).length === 0) {
    return res.status(400).json({ error: 'Nothing to change' })
  }

  const existing = await prisma.product.findUnique({ where: { id } })
  if (!existing) return res.status(404).json({ error: 'Product not found' })

  const product = await prisma.product.update({ where: { id }, data: parsed.data })
  res.json(product)
})

export default router