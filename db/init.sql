-- Схема и начальные данные магазина кофе Brew & Bean.
-- Этот файл автоматически выполняется при первом старте контейнера PostgreSQL.

CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price       INTEGER NOT NULL CHECK (price >= 0),
  category    TEXT NOT NULL,
  emoji       TEXT NOT NULL DEFAULT '',
  accent      TEXT NOT NULL DEFAULT '#6f4e37'
);

CREATE TABLE IF NOT EXISTS orders (
  id         SERIAL PRIMARY KEY,
  customer   TEXT NOT NULL,
  address    TEXT NOT NULL,
  total      INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id         SERIAL PRIMARY KEY,
  order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id),
  qty        INTEGER NOT NULL CHECK (qty > 0)
);

INSERT INTO products (id, name, description, price, category, emoji, accent) VALUES
  (1, 'Эфиопия Иргачеффе', 'Светлая обжарка, ноты жасмина и цитруса. Зерно 250 г.', 890, 'beans', '🫘', '#d9a86c'),
  (2, 'Колумбия Супремо', 'Средняя обжарка, шоколад и карамель. Зерно 250 г.', 790, 'beans', '🫘', '#c98a5e'),
  (3, 'Бразилия Сантос', 'Тёмная обжарка, орех и какао. Молотый, 250 г.', 690, 'ground', '☕', '#a96f4c'),
  (4, 'Эспрессо-смесь «Утро»', 'Плотная крема, баланс сладости и горечи. Молотый, 250 г.', 740, 'ground', '☕', '#8c5a3c'),
  (5, 'Капсулы «Ристретто» ×10', 'Интенсивный вкус, совместимы с Nespresso®.', 540, 'capsules', '🔘', '#6f4630'),
  (6, 'Капсулы «Лунго» ×10', 'Мягкий вкус для большой чашки.', 540, 'capsules', '🔘', '#7d5238'),
  (7, 'Кофеварка-гейзер 300 мл', 'Алюминий, на 6 чашек. Классическая мока.', 1990, 'accessories', '🫖', '#5b6b73'),
  (8, 'Ручная кофемолка', 'Керамические жернова, регулировка помола.', 2490, 'accessories', '⚙️', '#4f5b62')
ON CONFLICT (id) DO NOTHING;

-- Сбрасываем счётчик SERIAL, чтобы новые товары получали корректные id.
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));
