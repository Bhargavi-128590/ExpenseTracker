# SpendWise – Full-Stack Expense Tracker

Track income and expenses, set monthly budgets, and see where your money goes. Each user has a private account.

**Stack:** React 18 · Vite · Recharts · Node.js · Express · MongoDB (Mongoose) · JWT auth

## Features

- Sign up / log in (passwords hashed with bcrypt, sessions via JWT)
- Dashboard: balance, income, expenses, savings rate, category donut, 6-month chart
- Add / edit / delete transactions with client and server validation
- Search and filter by type, category and month; export to CSV
- Monthly budgets per category with progress and over-budget warnings
- Light / dark theme, currency switcher, responsive layout
- Security basics: Helmet, CORS allow-list, rate-limited auth routes, every query scoped to the logged-in user

## Project structure

```
src/                     React app
  components/ pages/ hooks/
  lib/api.js             the only file that talks to the backend
server/
  src/
    models/              User, Transaction, Budget (Mongoose)
    routes/              auth, transactions, budgets
    middleware/          auth (JWT), error handling
    app.js index.js
```

## Run locally

You need Node 18+ and a MongoDB database (local, or a free MongoDB Atlas cluster).

**1. Backend**
```bash
cd server
npm install
cp .env.example .env     # then edit .env: MONGODB_URI and JWT_SECRET
npm run dev              # http://localhost:5000
```

**2. Frontend** (new terminal, from the project root)
```bash
npm install
npm run dev              # http://localhost:5173
```

Create an account on the login screen, then click **Load demo data** on the dashboard.

## API

All routes except `/auth/register` and `/auth/login` need `Authorization: Bearer <token>`.

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create account, returns `{ token, user }` |
| POST | `/api/auth/login` | Log in, returns `{ token, user }` |
| GET | `/api/auth/me` | Current user |
| GET | `/api/transactions` | List the user's transactions |
| POST | `/api/transactions` | Create one |
| POST | `/api/transactions/bulk` | Create many (demo data) |
| PUT | `/api/transactions/:id` | Update one |
| DELETE | `/api/transactions/:id` | Delete one |
| DELETE | `/api/transactions` | Delete all of the user's transactions |
| GET | `/api/budgets` | Map of `categoryId -> monthly limit` |
| PUT | `/api/budgets/:categoryId` | Set a limit (0 removes it) |

## Roadmap

- [x] Phase 1: React UI
- [x] Phase 2: Express + MongoDB API with authentication
- [ ] Phase 3: Deploy (Vercel + Render + MongoDB Atlas), tests, recurring transactions, CSV import
