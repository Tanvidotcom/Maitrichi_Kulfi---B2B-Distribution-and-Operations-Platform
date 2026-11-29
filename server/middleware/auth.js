import jwt from 'jsonwebtoken'
import { prisma } from '../lib/prisma.js'

// Runs on every request. If a valid login cookie is present, attaches the user to req.user.
// It re-reads the user from the database each time, so disabling a user or changing
// a role takes effect immediately.
export async function loadUser(req, _res, next) {
  const token = req.cookies?.token
  if (token) {
    try {
      const { id } = jwt.verify(token, process.env.JWT_SECRET)
      const user = await prisma.user.findUnique({ where: { id } })
      if (user && user.status === 'APPROVED') req.user = user
    } catch {
      // invalid or expired token -> treated as logged out
    }
  }
  next()
}

// Usage: router.post('/', requireRole('ADMIN'), handler)
export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Please log in' })
  // Someone who logged in with a temporary password must choose their own password first.
  if (req.user.mustChangePassword) {
    return res.status(403).json({ error: 'Please set a new password first' })
  }
  if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Not allowed' })
  next()
}