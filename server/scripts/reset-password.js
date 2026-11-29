// Gives ONE account a new TEMPORARY password. Use it when the owner, the manager or a franchise
// login forgot the password (distributors and retailers are reset from the Users page).
//
// Run:  npm run reset-password -- 9876543210
// The temporary password is printed once. At the next login the person must choose their own.
import 'dotenv/config'
import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789'
const makeTempPassword = (length = 12) =>
  Array.from({ length }, () => ALPHABET[crypto.randomInt(ALPHABET.length)]).join('')

const phone = process.argv[2]?.trim()
if (!/^[6-9]\d{9}$/.test(phone ?? '')) {
  throw new Error('Give the 10-digit phone number, for example:  npm run reset-password -- 9876543210')
}

const user = await prisma.user.findUnique({ where: { phone } })
if (!user) throw new Error(`No account has the phone number ${phone}`)

const tempPassword = makeTempPassword()
await prisma.user.update({
  where: { id: user.id },
  data: { passwordHash: await bcrypt.hash(tempPassword, 10), mustChangePassword: true, resetRequestedAt: null },
})

console.log(`\nNew temporary password for ${user.name} (${user.role}, ${phone}):  ${tempPassword}`)
console.log('Send it privately. At the next login they must choose their own password.\n')
await prisma.$disconnect()
