# Server (Node.js + Express + Prisma + PostgreSQL)

## First-time setup (PowerShell)
    cd server
    npm install
    copy example.env .env          # then open .env and fill in the values
    npx prisma migrate dev --name init
    npx prisma db seed
    npm run dev                    # http://localhost:5000

Check it: open http://localhost:5000/api/health  -> {"ok":true}
          open http://localhost:5000/api/products -> 8 products

## Development logins (created by the seed; password = SEED_PASSWORD from .env)
ADMIN_NAME="", 
ADMIN_PHONE="", 
MANAGER_NAME="", 
MANAGER_PHONE=""
Change or delete these before go-live.

## Folders
- index.js               starts the server, mounts the routes, serves the built website in production
- prisma/schema.prisma   database tables
- prisma/seed.js         sample data (reads the products from client/src/data/mock.js)
- routes/                API endpoints (auth, products ...)
- middleware/auth.js     login check + role check (requireRole)
