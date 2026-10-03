import { Router } from 'express'
import { prisma } from '../lib/prisma.js'

const router = Router()

// Public: the home page shows these.
router.get('/', async (_req, res) => {
  const reviews = await prisma.review.findMany({ orderBy: { id: 'asc' } })
  res.json(reviews)
})

export default router