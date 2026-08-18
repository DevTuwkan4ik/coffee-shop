<p align="right">🇷🇺 <b>Русский</b> · <a href="README_EN.md">🇬🇧 English</a></p>

# ☕ Brew & Bean — интернет-магазин кофе

Учебный **фуллстек-проект**: витрина интернет-магазина с каталогом, корзиной и
оформлением заказа. Фронтенд на React + TypeScript, бэкенд на Express, база
данных PostgreSQL — всё поднимается одной командой через Docker.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![CI](https://github.com/DevTuwkan4ik/coffee-shop/actions/workflows/ci.yml/badge.svg)

## 🌐 Живое демо

**https://DevTuwkan4ik.github.io/coffee-shop/**

> На GitHub Pages работает витрина в демо-режиме (каталог и корзина на встроенных
> данных, заказ оформляется без реального сервера). Полная версия с бэкендом и
> базой запускается локально через Docker (см. ниже).

## ✨ Возможности

- Каталог товаров с фильтром по категориям и поиском
- Корзина с изменением количества и сохранением в `localStorage`
- Оформление заказа с формой доставки
- REST API: список товаров, товар по id, создание заказа
- Сумма заказа считается **на сервере** по ценам из базы (нельзя подделать с клиента)
- Заказы сохраняются в PostgreSQL (таблицы `orders` и `order_items`)

## 🏗️ Архитектура

```
            ┌──────────────┐      /api      ┌──────────────┐      SQL      ┌────────────┐
  Браузер ─▶│  frontend    │ ─────────────▶ │   backend    │ ───────────▶ │ PostgreSQL │
            │ React + nginx│                │   Express    │              │            │
            └──────────────┘                └──────────────┘              └────────────┘
                 :8080                            :4000                        :5432
```

nginx раздаёт собранную витрину и проксирует запросы `/api` на бэкенд.

## 🚀 Запуск через Docker

Нужен установленный Docker. Из корня проекта:

```bash
docker compose up --build
```

- Магазин: **http://localhost:8080**
- API: **http://localhost:4000/api/products**

Остановить: `docker compose down` (добавь `-v`, чтобы удалить данные базы).

## 🧪 Тесты

```bash
cd frontend
npm install
npm run build
npx playwright install --with-deps chromium   # один раз
npm run test:e2e
```

9 тестов на **Playwright** в настоящем headless-браузере, против
демо-режима (без бэкенда): загрузка каталога, счётчик в шапке,
изменение количества и пересчёт суммы, удаление позиции, HTML5-валидация
формы оформления, полный сценарий заказа с очисткой корзины после
успеха, сохранение корзины в `localStorage` между перезагрузками.

Отдельная джоба CI (`docker-e2e` в `.github/workflows/ci.yml`) поднимает
весь стек через `docker compose` и проверяет **настоящую** интеграцию с
бэкендом и PostgreSQL: каталог реально приходит из базы, оформленный
заказ получает подлинный ID из базы данных, а сумма заказа считается
**на сервере** по ценам из базы — даже если специально отправить
заниженную сумму с клиента, сервер её проигнорирует и пересчитает сам.

## 📚 API

| Метод | Путь | Описание |
|-------|------|----------|
| `GET` | `/api/products` | Список товаров |
| `GET` | `/api/products/:id` | Товар по id |
| `POST` | `/api/orders` | Оформить заказ |
| `GET` | `/api/health` | Проверка состояния |

Пример заказа:

```bash
curl -X POST http://localhost:4000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer":"Иван","address":"Москва","items":[{"id":1,"qty":2}]}'
```

## 🧱 Структура

```
coffee-shop/
├── docker-compose.yml        # db + backend + frontend
├── db/
│   └── init.sql              # схема и начальные товары
├── backend/                  # Express + PostgreSQL
│   ├── Dockerfile
│   └── src/
│       ├── server.js
│       ├── db.js
│       └── routes/{products,orders}.js
└── frontend/                 # React + TypeScript + Vite
    ├── Dockerfile            # сборка + nginx
    ├── nginx.conf
    ├── playwright.config.ts
    ├── e2e/
    │   └── cart-flow.spec.ts
    └── src/
        ├── App.tsx, api.ts, types.ts
        ├── cart/CartContext.tsx
        ├── data/products.ts  # данные для демо-режима
        └── components/*
```

## 🛠️ Локальная разработка (без Docker)

```bash
# фронтенд
cd frontend && npm install && npm run dev      # http://localhost:5173

# бэкенд (нужен запущенный PostgreSQL)
cd backend && npm install && npm start
```

## 📝 Лицензия

[MIT](LICENSE)
