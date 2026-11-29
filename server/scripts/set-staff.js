// Puts the REAL owner and manager phone numbers (and names) on the owner and manager accounts.
//
// 1. In server/.env set:  ADMIN_NAME, ADMIN_PHONE, MANAGER_NAME, MANAGER_PHONE
// 2. Run:  npm run staff
//
// By default the PASSWORD IS NOT CHANGED: the existing owner and manager accounts simply get the new
// name and phone number, and they keep the password they already have.
//
// If an earlier run of this script already gave them a random temporary password and you want the
// SEED_PASSWORD back, also put  USE_SEED_PASSWORD="yes"  in server/.env and run it once more.
//
// Products, inquiries and all other data are not touched.
import 'dotenv/config'
import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import { fileURLToPath } from 'node:url'

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
const makeTempPassword = (length = 12) =>
  Array.from({ length }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join('')

export async function setStaff({ prisma, env = process.env, log = console.log }) {
  const useSeed = String(env.USE_SEED_PASSWORD ?? '').trim().toLowerCase() === 'yes'
  if (useSeed && !env.SEED_PASSWORD) {
    throw new Error('USE_SEED_PASSWORD is "yes" but SEED_PASSWORD is empty in server/.env')
  }

  const people = [
    { role: 'ADMIN', label: 'Owner (Admin)', name: env.ADMIN_NAME?.trim(), phone: env.ADMIN_PHONE?.trim() },
    { role: 'MANAGER', label: 'Manager', name: env.MANAGER_NAME?.trim(), phone: env.MANAGER_PHONE?.trim() },
  ]

  // Check everything first, so nothing is changed if something is wrong.
  for (const p of people) {
    if (!p.name || p.name.length < 2) throw new Error(`Set ${p.role}_NAME in server/.env`)
    if (!/^[6-9]\d{9}$/.test(p.phone ?? '')) throw new Error(`${p.role}_PHONE must be a 10-digit mobile number`)
  }
  if (people[0].phone === people[1].phone) throw new Error('The owner and the manager need different phone numbers')

  const results = []
  for (const p of people) {
    const sameNumber = await prisma.user.findUnique({ where: { phone: p.phone } })
    if (sameNumber && sameNumber.role !== p.role) {
      throw new Error(`${p.phone} already belongs to a different kind of account. Use another number for the ${p.label}.`)
    }
    // The account with this number, or else the existing owner / manager account (the old demo one).
    const target = sameNumber ?? (await prisma.user.findFirst({ where: { role: p.role }, orderBy: { id: 'asc' } }))

    const data = { name: p.name, phone: p.phone, status: 'APPROVED', resetRequestedAt: null }
    let passwordNote = 'password not changed (same as before)'

    if (useSeed) {
      data.passwordHash = await bcrypt.hash(env.SEED_PASSWORD, 10)
      data.mustChangePassword = false
      passwordNote = 'password set to your SEED_PASSWORD'
    } else if (!target) {
      // No account exists yet for this role: create one with a temporary password.
      const temp = makeTempPassword()
      data.passwordHash = await bcrypt.hash(temp, 10)
      data.mustChangePassword = true
      passwordNote = `NEW account, temporary password: ${temp}`
    }

    if (target) await prisma.user.update({ where: { id: target.id }, data })
    else await prisma.user.create({ data: { ...data, role: p.role } })

    results.push({ ...p, passwordNote })
  }

  log('\nDone:\n')
  for (const r of results) log(`  ${r.label}: ${r.name}   phone ${r.phone}   ${r.passwordNote}`)
  log('\nThe old demo phone numbers no longer work.\n')
  return results
}

// Run for real only when started with "npm run staff" (not when imported by a test)
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { PrismaClient } = await import('@prisma/client')
  const prisma = new PrismaClient()
  try {
    await setStaff({ prisma })
  } finally {
    await prisma.$disconnect()
  }
}