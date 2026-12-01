import 'dotenv/config'
import express from 'express'
import cookieParser from 'cookie-parser'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pathToFileURL } from 'node:url'
import { prisma } from './lib/prisma.js'
import { loadUser } from './middleware/auth.js'
import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import inquiryRoutes from './routes/inquiries.js'
import reviewRoutes from './routes/reviews.js'
import userRoutes from './routes/users.js'
import stockRoutes from './routes/stock.js'
import dispatchRoutes from './routes/dispatch.js'
import franchiseRoutes from './routes/franchise.js'
import franchiseViewRoutes from './routes/franchiseView.js'
import workerRoutes from './routes/workers.js'
import reportRoutes from './routes/reports.js'
import { applySecurity } from './middleware/security.js'

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET is missing. Add it to server/.env (see example.env).')
}

export const app = express()
applySecurity(app)
app.use(express.json())
app.use(cookieParser())
app.use(loadUser)

app.get('/api/health', async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`
  res.json({ ok: true })
})
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/inquiries', inquiryRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/users', userRoutes)
app.use('/api/stock', stockRoutes)
app.use('/api/dispatch', dispatchRoutes)
app.use('/api/franchise', franchiseRoutes)
app.use('/api/franchise-view', franchiseViewRoutes)
app.use('/api/workers', workerRoutes)
app.use('/api/reports', reportRoutes)

// Unknown /api routes -> JSON 404
app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }))

// In production the same server also serves the built React website.
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientDist = path.join(__dirname, '../client/dist')
app.use(express.static(clientDist))
app.use((req, res, next) => {
  if (req.method !== 'GET') return next()
  res.sendFile(path.join(clientDist, 'index.html'), (err) => err && next())
})

// Last-resort error handler: never leak internals to the browser
app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Something went wrong on the server' })
})

const isMainModule = process.argv[1]
  && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href

if (isMainModule) {
  const port = process.env.PORT || 5000
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`))
}
