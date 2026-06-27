import express from "express";
import cors from "cors";
import { waitForDb } from "./db.js";
import productsRouter from "./routes/products.js";
import ordersRouter from "./routes/orders.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);

app.use((_req, res) => res.status(404).json({ error: "Маршрут не найден." }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера." });
});

waitForDb()
  .then(() => {
    app.listen(PORT, () => console.log(`API магазина кофе запущен на порту ${PORT}`));
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
