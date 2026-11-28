// Creates or resets ONE staff login (Admin or Manager) in the database in server/.env.
// Usage (PowerShell, from the server folder):
//   $env:LOGIN_PASSWORD='a-strong-password'
//   node scripts/set-login.js ADMIN 9000000001 "Owner"          <- dry run
//   node scripts/set-login.js ADMIN 9000000001 "Owner" --yes    <- saves
//   Remove-Item Env:LOGIN_PASSWORD
import bcrypt from 'bcryptjs'

await import('dotenv/config').catch(() => {})
const { prisma } = await import('../lib/prisma.js')

const apply = process.argv.includes('--yes')
const [role, phone, name] = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const password = process.env.LOGIN_PASSWORD

if (!['ADMIN', 'MANAGER'].includes(role) || !/^[6-9]\d{9}$/.test(phone ?? '') || !name) {
  console.error('Usage: node scripts/set-login.js <ADMIN|MANAGER> <10-digit phone> "<name>" [--yes]')
  process.exit(1)
}
if (!password || password.length < 12) {
  console.error('Set LOGIN_PASSWORD first (12 or more characters).')
  process.exit(1)
}

const host = new URL(process.env.DATABASE_URL).host
const cur = await prisma.user.findUnique({ where: { phone } })
console.log(`Database host: ${host}`)
console.log(cur ? `Phone ${phone} exists (role ${cur.role}). It will be set to ${role} with the new password.` : `Phone ${phone} is new. It will be created as ${role}.`)

if (!apply) {
  console.log('\nDRY RUN. Nothing saved. Add --yes to save.')
} else {
  const passwordHash = await bcrypt.hash(password, 10)
  await prisma.user.upsert({
    where: { phone },
    update: { name, passwordHash, role, status: 'APPROVED' },
    create: { name, phone, passwordHash, role, status: 'APPROVED' },
  })
  console.log(`\nSaved. ${role} ${phone} can now log in.`)
}
await prisma.$disconnect()
