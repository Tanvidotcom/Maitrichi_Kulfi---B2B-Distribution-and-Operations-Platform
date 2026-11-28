import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

await import('dotenv/config').catch(() => {})
const { prisma } = await import('../lib/prisma.js')

const products = await prisma.product.findMany({ include: { stock: true }, orderBy: { id: 'asc' } })

const rows = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  nameMr: p.nameMr,
  category: p.category,
  flavour: p.flavour,
  weight: p.weight,
  price: p.price,
  description: p.description,
  descriptionMr: p.descriptionMr,
  img: p.img,
  badge: p.badge,
  active: p.active,
  minQty: p.stock?.minQty ?? 0,
  unit: p.stock?.unit ?? 'pcs',
}))

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'products-export.json')
writeFileSync(file, JSON.stringify(rows, null, 2))

console.log(`Exported ${rows.length} products (${rows.filter((r) => r.active).length} shown, ${rows.filter((r) => !r.active).length} hidden)`)
console.log('File:', file)
await prisma.$disconnect()
