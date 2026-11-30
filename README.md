# Maitrichi Kulfi (मैत्रिची कुल्फी)

**Live site:** https://maitrichi-kulfi.onrender.com

Maitrichi Kulfi is a web application built to support the public-facing product catalogue and the day-to-day operations of a kulfi manufacturing and distribution business. Visitors can browse products in English or Marathi, prepare an order inquiry and send it through WhatsApp. Approved business users and staff can sign in to role-based dashboards to manage products, inquiries, inventory, production, dispatches, workers and franchise records.

The application has a React frontend, an Express API and a PostgreSQL database. In production, the Express server also serves the built frontend, so the website and API run through one Render web service. The database is hosted separately on Neon..

### Problem statement

A small manufacturing and distribution business needs to coordinate product information, stock, production, dispatches and communication with retailers, distributors and franchise outlets. When these records are maintained using separate registers, spreadsheets and phone conversations, it can take extra effort to keep information current. It can also be difficult to trace earlier inquiries, understand available stock or review dispatch activity in one place.

This project addresses that need by providing a shared application for product discovery and selected internal operations. It is intended to make routine records easier to maintain and give authorised staff a clearer view of business activity.

## Features

### Public website
- Product catalogue with search and category/filter options.
- Product detail pages with product information and pricing.
- Shopping cart with quantity updates.
- Pre-filled order inquiry sent to the business through WhatsApp; the cart is an inquiry flow, not an online payment checkout.
- Franchise inquiry form and contact information.
- Customer reviews.
- English and Marathi language selection.

### Admin and Manager operations
- Dashboard with operational summaries.
- Product listing and product information management (price editing is Admin-only).
- Review and approve or disable retailer and distributor registrations.
- View and update inquiry status: New, Contacted or Closed.
- Maintain distributor and retailer records.
- Create and manage dispatches, update dispatch status and record delivery details.
- View stock and record production entries.
- Maintain worker attendance.
- View business reports.

### Owner-only (Admin) operations
- Add products and change product information/prices.
- Create franchise accounts and view franchise dashboards.
- Access other Admin-only controls.

### Franchise portal
- Separate franchise login.
- Dashboard for the logged-in franchise.
- Daily closing entry for each product: quantity received, sold and remaining.
- Basic stock-out prediction using the available franchise records.
- Admin can view an individual franchise dashboard; this view is read-only.

### User roles

| Role | Main access |
|---|---|
| Visitor | Public pages, product catalogue and inquiry forms |
| User | Registered retailer or distributor account; account requires approval |
| Manager | Operational dashboard and permitted management functions |
| Admin (Owner) | Full owner controls, including product price changes, payroll and franchise management |
| Franchise | Own dashboard and daily closing records |

Access to individual actions is enforced by backend role checks, not only by hiding frontend navigation items.

##  Tech Stack

### Frontend (`client/`)

| Technology | Version | Purpose |
|---|---|---|
| React | 19.3.0 | Building the user interface |
| React DOM | 19.3.0 | Rendering React components |
| Vite | 8.3.1 | Frontend development and build tool |
| Tailwind CSS | 4.3.3 | Styling and responsive design |
| React Router DOM | 7.18.4 | Client-side routing and navigation |
| Recharts | 3.10.1 | Charts and data visualisation |
| @vitejs/plugin-react | 6.1.1 | React integration with Vite |
| @tailwindcss/vite | 4.3.3 | Tailwind CSS integration with Vite |

### Backend (`server/`)

| Technology | Version | Purpose |
|---|---|---|
| Node.js | 20 or higher | JavaScript runtime environment |
| Express.js | 5.2.1 | Backend framework and REST API development |
| Prisma ORM | 6.19.3 | Database access and query management |
| PostgreSQL | Neon-hosted | Relational database |
| Zod | 4.6.5 | Data validation |
| Dotenv | 18.0.5 | Environment variable management |

### Authentication and Security

| Technology | Version | Purpose |
|---|---|---|
| JSON Web Token (JWT) | 9.0.3 | User authentication |
| Bcryptjs | 3.0.3 | Password hashing |
| Cookie Parser | 1.4.7 | Handling authentication cookies |
| Helmet | 8.3.0 | HTTP security headers |
| Express Rate Limit | 8.7.5 | Limiting repeated API requests |

### Development Tools and Deployment

| Tool / Platform | Purpose |
|---|---|
| Nodemon 3.1.14 | Automatic backend server restart during development |
| Visual Studio Code | Code editor |
| Git and GitHub | Version control and source code management |
| Render | Hosting the web application and backend API |
| Neon | Managed PostgreSQL database hosting |

---

## 📁 Project Structure


```text
Maitrichi_Kulfi---B2B-Distribution-and-Operations-Platform/
├── client/
│   ├── public/                  # Logo, icons, product and decorative images
│   ├── src/
│   │   ├── components/          # Header, footer, sidebar and shared UI
│   │   ├── data/                # Local/mock product and review data used by seed/UI
│   │   ├── lib/                 # API helper, auth context, i18n and hooks
│   │   ├── pages/
│   │   │   ├── public/          # Home, products, cart, login, contact, etc.
│   │   │   ├── admin/           # Admin and Manager pages
│   │   │   └── franchise/       # Franchise dashboard and daily closing
│   │   ├── App.jsx              # Main page and role-based view selection
│   │   ├── config.js            # Business contact details (including WhatsApp)
│   │   └── main.jsx             # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js           # Local API proxy configuration
├── server/
│   ├── lib/                     # Prisma client and password rules
│   ├── middleware/              # Authentication, role checks and security setup
│   ├── prisma/
│   │   ├── migrations/          # Database migrations
│   │   ├── schema.prisma        # Database models and relations
│   │   └── seed.js              # Initial/sample database data
│   ├── routes/                  # API routes for auth, products, stock, dispatch,
│   │                            # inquiries, users, franchise, workers and reports
│   ├── scripts/                 # Staff setup, password reset and product transfer tools
│   ├── example.env              # Environment variable template
│   ├── index.js                 # Express entry point and production static hosting
│   └── package.json
├── .gitignore
└── README.md
```
## System architecture
<img width="1912" height="2922" alt="mermaid-diagram (1)" src="https://github.com/user-attachments/assets/2b3e376f-0e31-472a-a023-32a0a9bc8a02" />

---

## Application workflow
                    +----------------------------+
                    |   MAITRICHI KULFI WEBSITE   |
                    +-------------+--------------+
                                  |
                                  v
                    +----------------------------+
                    |         HOME PAGE          |
                    +-------------+--------------+
                                  |
                                  v
                    +----------------------------+
                    |       SELECT USER TYPE     |
                    +-------------+--------------+
                                  |
              +-------------------+-------------------+
              |                   |                   |
              v                   v                   v
       +-------------+     +-------------+     +-------------+
       |   VISITOR   |     |  BUSINESS   |     |  FRANCHISE  |
       | / CUSTOMER  |     |    USER     |     |   PARTNER   |
       +------+------+     +------+------+     +------+------+
              |                   |                   |
              v                   v                   v
       Browse Products      Login / Register      Franchise Login
              |                   |                   |
              v                   v                   v
       View Product         Account Approval      Franchise Dashboard
       Details              (New Users)                |
              |                   |                   v
              v                   v              Daily Closing
       Add to Cart          User Login                  |
              |                   |                   v
              v                   v              Enter Quantities
       Prepare Order        Role Verification     Received / Sold /
       Inquiry                    |               Remaining
              |           +-------+-------+             |
              v           |       |       |             v
       Send Inquiry        v       v       v        Save Daily
       through          ADMIN  MANAGER  FRANCHISE   Closing Record
       WhatsApp           |       |       |             |
              |           |       |       |             v
              v           v       v       |        View Stock-out
       Inquiry Sent   Admin   Manager     |        Prediction
                         |       |        |
                         v       v        |
                    Manage Business       |
                    Operations             |
                         |                 |
          +--------------+-----------+     |
          |              |           |     |
          v              v           v     |
       Products       Stock &     Inquiries |
       & Prices       Production  & Users   |
          |              |           |     |
          +--------------+-----------+     |
                         |                 |
                         v                 |
                    Dispatch Management    |
                         |                 |
                         v                 |
                    Worker Management      |
                    & Attendance           |
                         |                 |
                         v                 |
                    Reports & Monitoring  |
                         |                 |
                         +--------+--------+
                                  |
                                  v
                         +------------------+
                         |   END OF PROCESS |
                         +------------------+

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
   > **Important:** **Run the seed only once, on a new empty database.** It resets the products. Never run it on the live database after the owner has started adding products.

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
## Deployment (Render + Neon)

One Render **web service** builds the website and serves it together with the API.

- **Branch:** `main` (Auto-Deploy on, so every merged pull request deploys by itself)
- **Build command:**
  ```bash
  cd client && npm install --include=dev && npm run build && cd ../server && npm install && npx prisma generate && npx prisma migrate deploy
  ```
- **Start command:** `cd server && npm start`
- **Environment variables (names only):** `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `NODE_ENV=production`, `NODE_VERSION`. See `server/example.env` for any others.

### Render service settings

- **Runtime:** Node
- **Branch:** `main` (if this is the branch configured in the Render service)
- **Build command:**

```bash
cd client && npm install --include=dev && npm run build && cd ../server && npm install && npx prisma generate && npx prisma migrate deploy
```
### Production environment variables

Set the following in the Render service's Environment settings. Use the production database credentials and a separate strong secret; do not copy real values into this README.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon pooled PostgreSQL connection string |
| `DIRECT_URL` | Neon direct PostgreSQL connection string used by Prisma migrations |
| `JWT_SECRET` | Long, random signing secret for login tokens |
| `NODE_ENV` | Set to `production` |
| `NODE_VERSION` | Set to a supported Node.js 20+ version compatible with the project |
| `PORT` | Normally provided by Render; locally defaults to `5000` |

The `ADMIN_NAME`, `ADMIN_PHONE`, `MANAGER_NAME` and `MANAGER_PHONE` variables are used when running the staff setup script. See `server/example.env` for the complete template.

- **Start command:**
```bash
cd server && npm start
```
## Security

The application includes the following security measures in its current implementation:
- Passwords are hashed using Bcrypt (`bcryptjs`) before being stored; plaintext passwords are not stored in the user table.
- Login uses signed JWTs stored in an HTTP-only cookie, with `SameSite=Lax` and the `Secure` flag enabled in production.
- The API reloads the user record while checking the login cookie, so account approval/disabled status and role changes are reflected on subsequent requests.
- Backend middleware checks authentication and role permissions for protected operations.
- Users with a temporary password must change it before using protected application functions.
- Zod schemas validate important registration and password inputs.
- Helmet sets HTTP security headers and a Content Security Policy.
- Express rate limiting is applied to API traffic, login attempts, registration and inquiry submissions.
- The Express `X-Powered-By` header is disabled, and the final error handler avoids returning internal error details to the browser.
- Environment files containing database credentials and JWT secrets are excluded from Git through `.gitignore`.

For deployment, keep `.env` files and secrets out of source control, use unique production credentials, restrict access to the Render and Neon dashboards, and share temporary passwords only through a private channel.

---

## Screenshots
1. Home Page (ENG Language)
<img width="1034" height="810" alt="image" src="https://github.com/user-attachments/assets/43e5edbc-b7d1-4678-ba31-9751655179b8" />
<img width="1034" height="480" alt="image" src="https://github.com/user-attachments/assets/fab21d77-6e24-4536-9b90-182fd782923c" />
(Marathi Version)
<img width="1034" height="792" alt="image" src="https://github.com/user-attachments/assets/b82e3902-2cf4-49e2-96d6-613e515fb75b" />
<img width="1035" height="487" alt="image" src="https://github.com/user-attachments/assets/7aaf3253-6d17-4b75-80b6-f1adf1a7dfeb" />
2. Products page
<img width="1035" height="852" alt="image" src="https://github.com/user-attachments/assets/7c867a96-2966-4e05-93e5-37fb0f1276c0" />
<img width="1033" height="451" alt="image" src="https://github.com/user-attachments/assets/f43e5d7f-8951-4cd6-b4c4-0f84ea4d9c52" />
<img width="1034" height="573" alt="image" src="https://github.com/user-attachments/assets/6c1b9d47-2049-4af2-b073-41df9c99a66b" />
3. Register form
<img width="1034" height="651" alt="image" src="https://github.com/user-attachments/assets/0630b5d1-9f61-4778-b6a5-bc07bb38b1e1" />
4. Inquiry Cart:
<img width="1035" height="574" alt="image" src="https://github.com/user-attachments/assets/55767376-e1b8-4f42-91d5-06597a34f588" />
<img width="1034" height="676" alt="image" src="https://github.com/user-attachments/assets/41d604af-81d5-4a00-b0e5-23c57bc55ef4" />

---
## Developer
Developed by: Tanvi Nanaware, Ankita Masal

## Live deployed link
**Maitrichi Kulfi:** https://maitrichi-kulfi.onrender.com


## 📜 License
MIT License
