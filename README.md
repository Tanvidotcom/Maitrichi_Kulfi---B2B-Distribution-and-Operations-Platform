# Maitrichi Kulfi (मैत्रिची कुल्फी)

**Live site:** https://maitrichi-kulfi.onrender.com

A full-stack web application for **Maitrichi Kulfi**: a public product catalog (English and Marathi), an interactive cart that sends order inquiries through WhatsApp, and a management system for the owner, the manager and franchise partners.

## ✨ Features

- **Public site:** product catalog with search and filters, cart with WhatsApp inquiry, franchise inquiry form, reviews, English and Marathi.
- **Admin and Manager panel:** products and prices, user approval, inquiries, distributors, dispatch with stock reduction and delivery confirmation, stock and production log with a low-stock WhatsApp alert, workers and attendance, reports.
- **Owner-only (Admin):** price changes, payroll and salaries, franchise management.
- **Franchise login:** daily closing (received, sold, left), dashboard and a simple stock-out prediction. The Admin can view each franchise (view only).

Roles: Visitor, User (Retailer or Distributor), Manager, Admin, Franchise.

## 🚀 Tech Stack

- **Frontend (`client/`)**: React 19, Vite, Tailwind CSS v4, React Router v7, Recharts
- **Backend (`server/`)**: Node.js, Express 5, Prisma ORM, PostgreSQL (Neon DB)
- **Authentication**: JWT (JSON Web Tokens) with HTTP-only cookies and Bcrypt password hashing
- **Hosting**: Render (one web service serves the API and the built website), Neon (database)

---

## 📁 Project Structure

```text
Maitrichi_Kulfi---B2B-Distribution-and-Operations-Platform/
├── client/                 # React (Vite) frontend
│   ├── public/             # Logo, favicon and decoration photos
│   ├── src/
│   │   ├── components/     # Header, Footer, Sidebar and UI components
│   │   ├── pages/          # public/, admin/ and franchise/ pages
│   │   └── lib/            # AuthContext, API client, i18n
│   ├── src/config.js       # Business phone number and details
│   └── vite.config.js      # Dev server (proxy /api -> localhost:5000)
├── server/                 # Node.js + Express backend API
│   ├── prisma/             # Schema, migrations and seed script
│   ├── routes/             # auth, products, inquiries, users, stock, dispatch,
│   │                       # franchise, franchiseView, workers, reports, reviews
│   ├── middleware/         # Authentication, roles and security headers
│   ├── scripts/            # One-time admin scripts (staff logins, password reset, product copy)
│   ├── example.env         # Environment variable template
│   └── index.js            # Express server entry point
└── README.md
```

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v20 or higher)
- A PostgreSQL database (for example Neon)

---

### 2. Backend Setup (`server/`)

1. Go to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create your environment file. Copy `example.env` to `.env`:
   ```bash
   cp example.env .env
   ```
   Open `.env` and fill in the values. Never commit this file.
   ```env
   PORT=5000
   JWT_SECRET="a_long_random_secret"
   DATABASE_URL="postgresql://user:password@host-pooler.neon.tech/neondb?sslmode=require"
   DIRECT_URL="postgresql://user:password@host.neon.tech/neondb?sslmode=require"
   SEED_PASSWORD="a_password_for_the_development_accounts"
   ADMIN_NAME="Owner name"
   ADMIN_PHONE="10 digit mobile number"
   MANAGER_NAME="Manager name"
   MANAGER_PHONE="10 digit mobile number"
   ```
   `server/example.env` is the full, up-to-date list of variables.

4. Generate the Prisma client and apply the database migrations:
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

5. Seed the starter data (products, stock and the development accounts):
   ```bash
   npx prisma db seed
   ```
   > ⚠️ **Run the seed only once, on a new empty database.** It resets the products. Never run it on the live database after the owner has started adding products.

6. Start the backend:
   ```bash
   npm run dev
   ```
   *The server runs at `http://localhost:5000`.*

---

### 3. Frontend Setup (`client/`)

1. In a new terminal, go to `client`:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend:
   ```bash
   npm run dev
   ```
   *The application opens at `http://localhost:5173`.*

---

## Owner and manager logins

Put the real names and phone numbers in server/.env (ADMIN_NAME, ADMIN_PHONE, MANAGER_NAME,
MANAGER_PHONE), then run `npm run staff` in the server folder. The accounts keep their password.
If someone forgets a password: `npm run reset-password -- 98XXXXXXXX` gives a temporary one.

---

## 🌐 Deployment (Render + Neon)

One Render **web service** builds the website and serves it together with the API.

- **Branch:** `main` (Auto-Deploy on, so every merged pull request deploys by itself)
- **Build command:**
  ```bash
  cd client && npm install --include=dev && npm run build && cd ../server && npm install && npx prisma generate && npx prisma migrate deploy
  ```
- **Start command:** `cd server && npm start`
- **Environment variables (names only):** `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `NODE_ENV=production`, `NODE_VERSION`. See `server/example.env` for any others.

Notes:
- Use a **new, long random `JWT_SECRET`** on the live site, not the development one.
- Code is deployed by Git. **Data is not**: the live database is separate from any development database.
- To copy products between two databases, see `server/scripts/export-products.js` and `server/scripts/import-products.js`.

---

## 📲 WhatsApp Inquiries

Visitors can browse kulfis, add items to their cart, and send pre-filled order inquiries directly via WhatsApp. The recipient phone number is set in `client/src/config.js`.

---

## 📜 License

MIT License
