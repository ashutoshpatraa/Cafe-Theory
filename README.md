<div align="center">

<img src="client/public/logo/cup-theory-icon.svg" alt="Cup Theory Logo" width="72" height="72" />

# CUP THEORY

### **Good Coffee. Better Mood.** — *SIP • RELAX • REPEAT*

A full-stack **Neo-Brutalist** specialty café ordering & business intelligence platform featuring a **Customer Ordering Portal** and a live **Admin BI Dashboard**, powered by React 19, Express 5, Prisma ORM, and Neon PostgreSQL.

[![React](https://img.shields.io/badge/React-19-6944A5?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-392536?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express-5-38271F?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6-B9855B?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://neon.tech/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-6944A5?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Customer Portal:** [Cup Theory — Good Coffee. Better Mood.](https://cafe-theory-api.onrender.com/)  
**Admin Portal:** [Cup Theory — Admin Command Centre](https://cafe-theory-api.onrender.com/admin)  
**Repository:** [github.com/ashutoshpatraa/Cafe-Theory](https://github.com/ashutoshpatraa/Cafe-Theory)

[Features](#-features) • [Screenshots](#-screenshots) • [Quick Start](#-quick-start) • [Demo Credentials](#-demo-access) • [Architecture](#-architecture) • [Scripts](#-available-scripts)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### ☕ Customer Portal (`/`)
- **Curved-Indicator Sidebar**: 5 fixed navigation items (*Home*, *Explore Menu*, *My Cart*, *My Orders*, *My Profile*) with a sliding SVG concave cutout indicator and responsive mobile bottom bar.
- **Editorial Home Dashboard**: Hero banner, category shortcuts (*Beverages*, *Snacks*, *Desserts*), real sales-backed *Best Seller* badges, and *Offers & Combos*.
- **Explore Menu**: PostgreSQL-backed catalog across 8 categories with debounced search, category filters, availability status, and product detail modal.
- **Persistent Cart & Checkout**: Server-side PostgreSQL cart (`CartItem`), 5% GST calculation, Dine-In / Takeaway selection, and atomic `prisma.$transaction` order placement.
- **Orders & Profile**: Live status timeline (`OrderStatusHistory`), one-click Reorder, profile editing, password updates, and `httpOnly` JWT cookie auth.

</td>
<td width="50%" valign="top">

### 📊 Admin BI Portal (`/admin`)
- **Executive Dashboard**: 5 KPI cards (*Total Revenue*, *Total Orders*, *Avg Order Value*, *Gross Profit*, *Net Profit*) with period-over-period deltas and sparklines.
- **Interactive Analytics**: Recharts Revenue/Profit/Orders/AOV trend (daily, weekly, monthly), Weekday Sales bar chart, Product Revenue donut, and 7×7 Peak Hours heatmap.
- **Financials & Profitability**: Simulated COGS, reconciled ingredient recipes, prorated operating expenses (₹73,000/mo), margin rankings, and *Simulated Demo Data* badge.
- **Operations**: Live Order status & payment management, Menu availability/featured toggles, Ingredient Inventory stock alerts, and **One-Click CSV Exports**.
- **Global Date Filtering**: *Today*, *Yesterday*, *Last 7 Days*, *Last 30 Days*, *This Month*, *Last Month*, and *Custom Range*.

</td>
</tr>
</table>

---

## 📸 Screenshots

| Customer Home Dashboard | Admin Business Intelligence Dashboard |
| :---: | :---: |
| ![Cup Theory Customer Home](docs/screenshots/customer-home.png) | ![Cup Theory Admin Dashboard](docs/screenshots/admin-dashboard.png) |

| Explore Menu | Orders & Sales Management | Customer Sign In |
| :---: | :---: | :---: |
| ![Cup Theory Explore Menu](docs/screenshots/customer-menu.png) | ![Cup Theory Admin Orders](docs/screenshots/admin-orders.png) | ![Cup Theory Login](docs/screenshots/customer-login.png) |

---

## 🚀 Quick Start

### Option 1: One-Click Windows Setup & Run

1. Double-click **`setup.bat`** — creates `.env`, installs root/client/server dependencies, runs Prisma migrations, and seeds PostgreSQL.
2. Double-click **`run.bat`** — starts both Vite (`5173`) and Express (`3001`) dev servers.

### Option 2: Manual Setup (macOS / Linux / Windows)

```bash
# 1. Install all dependencies (root, client, server)
npm install

# 2. Configure environment
cp .env.example .env

# 3. Generate Prisma Client, run migrations & seed demo data
npm run db:generate
npm run db:migrate
npm run db:seed

# 4. Start frontend (5173) and backend (3001) concurrently
npm run dev
```

---

## 🔑 Demo Access

### Customer Portal — `http://localhost:5173`
- **Email**: `demo@cuptheory.com`
- **Password**: `CupTheory123!`
- *(A **"Use demo credentials"** one-click fill button is also available on `/login`.)*

### Admin BI Portal — `http://localhost:5173/admin`
- **Login URL**: `http://localhost:5173/admin/login`
- **Email**: `admin@cuptheory.com`
- **Password**: `AdminTheory123!`
- *(A **"Use demo admin credentials"** shortcut is available on `/admin/login`.)*
- **Pre-seeded Dataset**:
  - **8** categories and **32** products (customer-facing selling prices preserved)
  - **31** demo customers and **489** orders spread across **90 days** with `OrderItem` cost snapshots
  - **16** ingredients, **27** reconciled recipe mappings, and **90 days** of prorated simulated operating expenses (₹73,000/month) — documented in [docs/FINANCIALS.md](docs/FINANCIALS.md)

---

## 🏗 Architecture

```text
Browser ──▶ Vite Dev Server (:5173) ──▶ /api proxy ──▶ Express 5 API (:3001) ──▶ Prisma ORM ──▶ Neon PostgreSQL (neondb)
```

```text
Cafe Theory/
├── client/          # React 19 + TypeScript + Tailwind CSS + Recharts + Zustand
├── server/          # Express 5 REST API (Route → Controller → Service → Prisma)
├── prisma/          # schema.prisma, migrations/, seed.ts
├── docs/            # FINANCIALS.md & screenshots/
├── setup.bat        # Windows one-click setup
└── run.bat          # Windows one-click dev launcher
```

### Design Tokens
- **Customer Portal**: Deep Espresso `#392536` • Rich Plum `#6944A5` • Soft Lavender `#E9DDF7` • Warm Ivory `#FFF9F1` • Caramel `#C99561`
- **Admin Portal**: Espresso Brown `#38271F` • Warm Cream `#F5EFE6` • Caramel `#B9855B` • Muted Sage `#87917A`

---

## 🛠 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start client (`5173`) and server (`3001`) concurrently |
| `npm run build` | Production build for both client and server |
| `npm run typecheck` | Strict TypeScript check (`tsc --noEmit`) on client and server |
| `npm run lint` | Run ESLint across `client/` |
| `npm test` | Run full-stack API & financial integration test suite |
| `npm run db:generate` | Regenerate Prisma Client |
| `npm run db:migrate` | Create and apply Prisma migrations |
| `npm run db:seed` | Seed categories, products, recipes, ingredients, orders & expenses |
| `npm run db:reset` | Reset, re-migrate, and re-seed PostgreSQL database |
| `npm run db:studio` | Open Prisma Studio visual database browser |
