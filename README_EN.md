<p align="right"><a href="README.md">🇷🇺 Русский</a> · 🇬🇧 <b>English</b></p>

# ☕ Brew & Bean — Coffee Shop

A **full-stack** learning project: an online coffee store with catalog, cart and
checkout. React + TypeScript on the frontend, Express on the backend, PostgreSQL
as the database — the whole stack spins up with a single Docker command.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![CI](https://github.com/DevTuwkan4ik/coffee-shop/actions/workflows/ci.yml/badge.svg)

## 🌐 Live demo

**https://DevTuwkan4ik.github.io/coffee-shop/**

> GitHub Pages runs the storefront in demo mode (catalog and cart use bundled
> data, checkout works without a real server). The full version with backend and
> database runs locally via Docker (see below).

## ✨ Features

- Product catalog with category filter and search
- Cart with quantity controls, persisted in `localStorage`
- Checkout with a delivery form
- REST API: list products, product by id, create order
- Order total is computed **on the server** from DB prices (can't be forged client-side)
- Orders are stored in PostgreSQL (`orders` and `order_items` tables)

## 🏗️ Architecture

```
            ┌──────────────┐      /api      ┌──────────────┐      SQL      ┌────────────┐
  Browser ─▶│  frontend    │ ─────────────▶ │   backend    │ ───────────▶ │ PostgreSQL │
            │ React + nginx│                │   Express    │              │            │
            └──────────────┘                └──────────────┘              └────────────┘
                 :8080                            :4000                        :5432
```

nginx serves the built storefront and proxies `/api` requests to the backend.

## 🚀 Run with Docker

Requires Docker. From the project root:

```bash
docker compose up --build
```

- Store: **http://localhost:8080**
- API: **http://localhost:4000/api/products**

Stop: `docker compose down` (add `-v` to also drop the database volume).

## 🧪 Tests

```bash
cd frontend
npm install
npm run build
npx playwright install --with-deps chromium   # once
npm run test:e2e
```

9 **Playwright** tests in a real headless browser, against demo mode
(no backend): catalog loading, the header count badge, quantity
+/− updating the total, removing a line, HTML5 checkout-form
validation, a full order completing and clearing the cart afterward,
and cart persistence in `localStorage` across reloads.

A separate CI job (`docker-e2e` in `.github/workflows/ci.yml`) spins up
the whole stack with `docker compose` and checks the **real** backend
and PostgreSQL integration: the catalog genuinely comes from the
database, a placed order gets an authentic database-generated ID, and
the order total is computed **on the server** from DB prices — even
if the client deliberately sends a lowballed total, the server ignores
it and recomputes its own.

## 📚 API

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/products` | List products |
| `GET` | `/api/products/:id` | Product by id |
| `POST` | `/api/orders` | Create an order |
| `GET` | `/api/health` | Health check |

Order example:

```bash
curl -X POST http://localhost:4000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer":"John","address":"NYC","items":[{"id":1,"qty":2}]}'
```

## 🧱 Structure

```
coffee-shop/
├── docker-compose.yml        # db + backend + frontend
├── db/
│   └── init.sql              # schema and seed products
├── backend/                  # Express + PostgreSQL
│   ├── Dockerfile
│   └── src/
│       ├── server.js
│       ├── db.js
│       └── routes/{products,orders}.js
└── frontend/                 # React + TypeScript + Vite
    ├── Dockerfile            # build + nginx
    ├── nginx.conf
    ├── playwright.config.ts
    ├── e2e/
    │   └── cart-flow.spec.ts
    └── src/
        ├── App.tsx, api.ts, types.ts
        ├── cart/CartContext.tsx
        ├── data/products.ts  # data for demo mode
        └── components/*
```

## 🛠️ Local development (without Docker)

```bash
# frontend
cd frontend && npm install && npm run dev      # http://localhost:5173

# backend (requires a running PostgreSQL)
cd backend && npm install && npm start
```

## 📝 License

[MIT](LICENSE)
