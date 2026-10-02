// Fills the database with the sample products/reviews from the Figma design,
// plus two development accounts (owner and manager).
import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { products, reviews } from '../../client/src/data/mock.js'

const prisma = new PrismaClient()

if (!process.env.SEED_PASSWORD) throw new Error('Set SEED_PASSWORD in server/.env first')

for (const { id, ...p } of products) {
  const product = await prisma.product.upsert({
    where: { slug: p.slug },
    update: p,
    create: p,
  })
  await prisma.stock.upsert({
    where: { productId: product.id },
    update: {},
    create: { productId: product.id, qty: 100, minQty: 50 },
  })
}

if ((await prisma.review.count()) === 0) {
  await prisma.review.createMany({
    data: reviews.map(({ id, avatar, ...r }) => r),
  })
}

const passwordHash = await bcrypt.hash(process.env.SEED_PASSWORD, 10)
const accounts = [
  { phone: '9000000001', name: 'Owner (dev)', role: 'ADMIN' },
  { phone: '9000000002', name: 'Manager (dev)', role: 'MANAGER' },
]
for (const a of accounts) {
  await prisma.user.upsert({
    where: { phone: a.phone },
    update: {},
    create: { ...a, status: 'APPROVED', passwordHash },
  })
}

console.log('Seeded: products, stock, reviews, admin 9000000001, manager 9000000002')
await prisma.$disconnect()
