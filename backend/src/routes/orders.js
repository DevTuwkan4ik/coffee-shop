import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// POST /api/orders — оформить заказ
// Тело: { customer, address, items: [{ id, qty }], total }
router.post("/", async (req, res, next) => {
  const { customer, address, items } = req.body ?? {};

  if (typeof customer !== "string" || customer.trim() === "") {
    return res.status(400).json({ error: "Укажите имя." });
  }
  if (typeof address !== "string" || address.trim() === "") {
    return res.status(400).json({ error: "Укажите адрес доставки." });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Корзина пуста." });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Считаем сумму по ценам из базы — нельзя доверять цене с клиента.
    let total = 0;
    const validItems = [];
    for (const item of items) {
      const { rows } = await client.query(
        "SELECT id, price FROM products WHERE id = $1",
        [item.id]
      );
      if (rows.length === 0) continue;
      const qty = Math.max(1, Number(item.qty) || 1);
      total += rows[0].price * qty;
      validItems.push({ id: rows[0].id, qty });
    }

    if (validItems.length === 0) {
      await client.query("ROLLBACK");
      return res.status(400).json({ error: "Нет валидных товаров в заказе." });
    }

    const orderResult = await client.query(
      "INSERT INTO orders (customer, address, total) VALUES ($1, $2, $3) RETURNING id",
      [customer.trim(), address.trim(), total]
    );
    const orderId = orderResult.rows[0].id;

    for (const item of validItems) {
      await client.query(
        "INSERT INTO order_items (order_id, product_id, qty) VALUES ($1, $2, $3)",
        [orderId, item.id, item.qty]
      );
    }

    await client.query("COMMIT");
    res.status(201).json({ id: orderId, total });
  } catch (err) {
    await client.query("ROLLBACK");
    next(err);
  } finally {
    client.release();
  }
});

export default router;
