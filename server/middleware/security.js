import helmet from 'helmet'
import rateLimit from 'express-rate-limit'

// Builds a limiter: "limit" requests per "minutes" for each visitor (by IP address).
const limiter = (minutes, limit, message, countOnlyFailures = false) =>
  rateLimit({
    windowMs: minutes * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: countOnlyFailures, // for login: only wrong passwords are counted
    message: { error: message },
  })

// Call this ONCE in server/index.js, before the routes.
export function applySecurity(app) {
  // Render puts one proxy in front of the server. Without this line every visitor
  // would look like the same IP address and the limits below would lock everyone out.
  app.set('trust proxy', 1)

  // Hides the "X-Powered-By: Express" header
  app.disable('x-powered-by')

  // Security headers (helmet) + a Content Security Policy:
  // the browser may only load things from the places listed here.
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'https://res.cloudinary.com'],
          connectSrc: ["'self'"],
          frameSrc: ["'self'", 'https://www.google.com'],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          frameAncestors: ["'self'"],
          upgradeInsecureRequests: null,
        },
      },
      crossOriginEmbedderPolicy: false,
    }),
  )

  // Slow down guessing of passwords and spam
  app.use('/api', limiter(15, 1000, 'Too many requests. Please wait a few minutes and try again.'))
  app.use('/api/auth/login', limiter(15, 10, 'Too many wrong logins. Please try again in 15 minutes.', true))
  app.use('/api/auth/register', limiter(60, 10, 'Too many sign-ups from this network. Please try again later.'))
  app.use('/api/auth/forgot', limiter(60, 5, 'Too many reset requests. Please try again later.'))
  app.use('/api/auth/change-password', limiter(60, 10, 'Too many attempts. Please try again later.', true))
  app.post('/api/inquiries', limiter(60, 20, 'Too many inquiries sent. Please try again later.'))
}
