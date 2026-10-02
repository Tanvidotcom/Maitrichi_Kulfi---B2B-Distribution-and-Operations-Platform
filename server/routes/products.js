import { Router } from 'express'
import { prisma } from '../lib/prisma.js'

const router = Router()

router.get('/', async (_req, res) => {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { id: 'asc' },
  })
  res.json(products)
})

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id)) return res.status(404).json({ error: 'Product not found' })
  const product = await prisma.product.findUnique({ where: { id } })
  if (!product || !product.active) return res.status(404).json({ error: 'Product not found' })
  res.json(product)
})

// Admin add / edit / change price comes on Day 2.

export default router
