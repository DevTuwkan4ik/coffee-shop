import { Product } from "../types";
import { useCart } from "../cart/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="product">
      <div className="product__image" style={{ background: product.accent }}>
        <span>{product.emoji}</span>
      </div>
      <div className="product__body">
        <h3 className="product__name">{product.name}</h3>
        <p className="product__desc">{product.description}</p>
        <div className="product__footer">
          <span className="product__price">{product.price.toLocaleString("ru-RU")} ₽</span>
          <button className="product__add" type="button" onClick={() => add(product)}>
            В корзину
          </button>
        </div>
      </div>
    </article>
  );
}
