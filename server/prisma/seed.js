// Sets up a NEW database: loads the products and reviews from client/src/data/mock.js
// and creates two development accounts (owner and manager).
//
// Run it with:  npx prisma db seed
//
// WARNING: this makes the products in the database match mock.js exactly.
// Products that are not in mock.js are removed (or hidden if an inquiry already uses them).
// Use it while building. Once the owner starts adding products from the admin page,
// do NOT run it again, or it would remove the owner's products.
import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { products, reviews } from '../../client/src/data/mock.js'

const prisma = new PrismaClient()

if (!process.env.SEED_PASSWORD) throw new Error('Set SEED_PASSWORD in server/.env first')

// 1. Add or update the products from mock.js (matched by slug) and make sure each has a stock row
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

// 2. Remove old products that are no longer in mock.js (for example when a product was renamed).
//    If a product is already used in an inquiry, it is hidden instead of deleted.
const keepSlugs = products.map((p) => p.slug)
const oldProducts = await prisma.product.findMany({
  where: { slug: { notIn: keepSlugs } },
  include: { _count: { select: { items: true } } },
})
for (const old of oldProducts) {
  if (old._count.items === 0) {
    await prisma.stock.deleteMany({ where: { productId: old.id } })
    await prisma.product.delete({ where: { id: old.id } })
  } else {
    await prisma.product.update({ where: { id: old.id }, data: { active: false } })
  }
}

// 3. Reviews (only if there are none yet)
if ((await prisma.review.count()) === 0) {
  await prisma.review.createMany({
    data: reviews.map(({ id, avatar, ...r }) => r),
  })
}

// 4. Development accounts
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

console.log(
  `Seeded: ${products.length} products, stock, reviews, admin 9000000001, manager 9000000002` +
    (oldProducts.length ? `. Cleaned up ${oldProducts.length} old product(s).` : '.'),
)
await prisma.$disconnect()