import { useEffect, useState } from "react";
import { Product } from "./types";
import { fetchProducts, hasBackend } from "./api";
import { CartProvider } from "./cart/CartContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import CartDrawer from "./components/CartDrawer";

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <CartProvider>
      <Header onOpenCart={() => setCartOpen(true)} />
      <Hero />

      {loading ? (
        <p className="status">Загрузка каталога…</p>
      ) : (
        <ProductGrid products={products} />
      )}

      <section className="about" id="about">
        <h2>О нас</h2>
        <p>
          Brew &amp; Bean — небольшая обжарочная. Мы закупаем зелёное зерно
          напрямую у фермеров и обжариваем под каждый способ заваривания.
        </p>
      </section>

      <footer className="footer">
        <span>© 2026 Brew &amp; Bean</span>
        <span className="footer__mode">
          {hasBackend ? "Подключён бэкенд (API + PostgreSQL)" : "Демо-режим (витрина)"}
        </span>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  );
}
