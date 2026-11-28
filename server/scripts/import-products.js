// Copies products from products-export.json into the database in server/.env.
// - Matches products by slug: existing ones are UPDATED, missing ones are CREATED.
// - Never deletes anything. Never touches users, inquiries, dispatches or stock quantities.
// - Without --apply it only shows what it WOULD do.
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

await import('dotenv/config').catch(() => {})
const { prisma } = await import('../lib/prisma.js')

const apply = process.argv.includes('--apply')
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'products-export.json')
if (!existsSync(file)) {
  console.error('products-export.json not found in server/scripts/. Put the file there first.')
  process.exit(1)
}

const host = new URL(process.env.DATABASE_URL).host
console.log(`Database host: ${host}`)
console.log(apply ? 'MODE: APPLY (changes will be saved)\n' : 'MODE: DRY RUN (nothing is saved)\n')

const rows = JSON.parse(readFileSync(file, 'utf8'))
const bad = rows.filter((r) => !r.slug || !r.name || !Number.isInteger(r.price) || r.price < 0)
if (bad.length) {
  console.error('Some rows in the file are invalid:', bad.map((b) => b.slug ?? b.name))
  process.exit(1)
}

const existing = await prisma.product.findMany({ include: { stock: true } })
const bySlug = new Map(existing.map((p) => [p.slug, p]))
const inFile = new Set(rows.map((r) => r.slug))

let created = 0
let updated = 0
for (const r of rows) {
  const cur = bySlug.get(r.slug)
  const data = {
    name: r.name,
    nameMr: r.nameMr,
    category: r.category,
    flavour: r.flavour,
    weight: r.weight,
    price: r.price,
    description: r.description,
    descriptionMr: r.descriptionMr,
    img: r.img,
    badge: r.badge ?? null,
    active: Boolean(r.active),
  }
  console.log(`${cur ? 'update' : 'create'}  ${r.slug.padEnd(28)} ₹${String(r.price).padEnd(5)} ${r.active ? 'shown' : 'hidden'}`)
  cur ? updated++ : created++

  if (apply) {
    const p = await prisma.product.upsert({ where: { slug: r.slug }, update: data, create: { slug: r.slug, ...data } })
    // Stock: only create a missing row (quantity 0). Existing quantities are never changed.
    if (!cur?.stock) {
      await prisma.stock.upsert({
        where: { productId: p.id },
        update: {},
        create: { productId: p.id, qty: 0, minQty: r.minQty ?? 0, unit: r.unit ?? 'pcs' },
      })
    }
  }
}

const untouched = existing.filter((p) => !inFile.has(p.slug))
if (untouched.length) {
  console.log('\nOn this database but NOT in your file (left unchanged):')
  for (const p of untouched) console.log(`  ${p.slug}  ${p.active ? 'SHOWN on the website' : 'hidden'}`)
}

console.log(`\n${apply ? 'Done' : 'Would do'}: ${created} created, ${updated} updated.`)
if (!apply) console.log('Run again with --apply to save.')
await prisma.$disconnect()
