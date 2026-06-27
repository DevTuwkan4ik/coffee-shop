import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

// GET /api/products — список товаров
router.get("/", async (_req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT id, name, description, price, category, emoji, accent FROM products ORDER BY id"
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id — один товар
router.get("/:id", async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Некорректный id." });
  }
  try {
    const { rows } = await pool.query(
      "SELECT id, name, description, price, category, emoji, accent FROM products WHERE id = $1",
      [id]
    );
    if (rows.length === 0) return res.status(404).json({ error: "Товар не найден." });
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

export default router;
