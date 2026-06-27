import { useMemo, useState } from "react";
import { CATEGORIES, Category, Product } from "../types";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const byCategory = category === "all" || p.category === category;
      const byQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
      return byCategory && byQuery;
    });
  }, [products, category, query]);

  return (
    <section className="catalog" id="catalog">
      <div className="catalog__head">
        <h2 className="catalog__title">Каталог</h2>
        <input
          className="catalog__search"
          type="search"
          placeholder="Поиск по названию…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="filters">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`filters__btn${category === c.id ? " is-active" : ""}`}
            onClick={() => setCategory(c.id)}
          >
            {c.title}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="catalog__empty">Ничего не найдено.</p>
      ) : (
        <div className="grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
