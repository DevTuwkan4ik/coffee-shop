import pg from "pg";

const { Pool } = pg;

// Параметры берём из переменных окружения (их задаёт docker-compose).
export const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT) || 5432,
  user: process.env.PGUSER || "coffee",
  password: process.env.PGPASSWORD || "coffee",
  database: process.env.PGDATABASE || "coffee_shop",
});

// База в контейнере может стартовать чуть позже бэкенда — ждём её с повторами.
export async function waitForDb(retries = 10, delayMs = 2000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pool.query("SELECT 1");
      console.log("Подключение к базе установлено.");
      return;
    } catch (err) {
      console.log(`База недоступна (попытка ${attempt}/${retries}): ${err.message}`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  throw new Error("Не удалось подключиться к базе данных.");
}
