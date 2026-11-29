// Sets up a NEW database: loads the products and reviews from client/src/data/mock.js
// (it does NOT create any login accounts: use "npm run staff" for the owner and manager).
//
// Run it with:  npx prisma db seed
//
// WARNING: this makes the products in the database match mock.js exactly.
// Products that are not in mock.js are removed (or hidden if an inquiry already uses them).
// Use it while building. Once the owner starts adding products from the admin page,
// do NOT run it again, or it would remove the owner's products.
import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { products, reviews } from '../../client/src/data/mock.js'

const prisma = new PrismaClient()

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

console.log(
  `Seeded: ${products.length} products, stock and reviews. Next: run "npm run staff" to create the owner and manager logins` +
    (oldProducts.length ? `. Cleaned up ${oldProducts.length} old product(s).` : '.'),
)
await prisma.$disconnect()