# Maitrichi Kulfi (मैत्रिची कुल्फी)

A full-stack web application for **Maitrichi Kulfi**, featuring a public product catalog, interactive cart with direct WhatsApp order inquiries, and an admin/manager management dashboard for products, inventory, users, and inquiries.

## 🚀 Tech Stack

- **Frontend (`client/`)**: React 19, Vite, Tailwind CSS v4, React Router v7, Recharts
- **Backend (`server/`)**: Node.js, Express 5, Prisma ORM, PostgreSQL (Neon DB)
- **Authentication**: JWT (JSON Web Tokens) with HTTP-only cookies & Bcrypt password hashing

---

## 📁 Project Structure

```text
kulfi-client-js/
├── client/              # React (Vite) Frontend Application
│   ├── src/
│   │   ├── components/  # Header, Sidebar, and UI components
│   │   ├── pages/       # Public (Home, Products, Cart, Auth) & Admin pages
│   │   └── lib/         # AuthContext, API client, i18n
│   └── vite.config.js   # Vite dev server configuration (Proxy /api -> localhost:5000)
├── server/              # Node.js + Express Backend API
│   ├── prisma/          # Prisma schema and seed script
│   ├── routes/          # Express API endpoints (auth, products)
│   ├── middleware/      # Auth & role-based access middleware
│   ├── .env.example     # Environment variable template
│   └── index.js         # Express server entry point
└── README.md
```

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v20 or higher)
- PostgreSQL Database (e.g. Neon PostgreSQL)

---

### 2. Backend Setup (`server/`)

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in your PostgreSQL connection string and secrets:
   ```env
   PORT=5000
   JWT_SECRET="your_secure_random_jwt_secret"
   DATABASE_URL="postgresql://user:password@host-pooler.neon.tech/neondb?sslmode=require"
   DIRECT_URL="postgresql://user:password@host.neon.tech/neondb?sslmode=require"
   SEED_PASSWORD="your_admin_seed_password"
   ```

4. Generate Prisma Client & Run Database Migrations:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

5. Seed Initial Data (Products, Stock, Admin/Manager Accounts):
   ```bash
   npx prisma db seed
   ```

6. Start Backend Server:
   ```bash
   npm run dev
   ```
   *The server will start at `http://localhost:5000`.*

---

### 3. Frontend Setup (`client/`)

1. In a new terminal, navigate to `client`:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start Frontend Dev Server:
   ```bash
   npm run dev
   ```
   *The application will open at `http://localhost:5173`.*

---

## Owner and manager logins

Put the real names and phone numbers in server/.env (ADMIN_NAME, ADMIN_PHONE, MANAGER_NAME,
MANAGER_PHONE), then run `npm run staff` in the server folder. The accounts keep their password.
If someone forgets a password: `npm run reset-password -- 98XXXXXXXX` gives a temporary one.

---

## 📲 WhatsApp Inquiries

Visitors can browse kulfis, add items to their cart, and send pre-filled order inquiries directly via WhatsApp. The recipient phone number can be configured in `client/src/config.js`.

---

## 📜 License

MIT License
