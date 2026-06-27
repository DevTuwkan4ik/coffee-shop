import { useCart } from "../cart/CartContext";

interface HeaderProps {
  onOpenCart: () => void;
}

export default function Header({ onOpenCart }: HeaderProps) {
  const { count } = useCart();

  return (
    <header className="header">
      <div className="header__inner">
        <a className="brand" href="#top">
          <span className="brand__mark">☕</span>
          <span className="brand__name">Brew &amp; Bean</span>
        </a>

        <nav className="nav">
          <a href="#catalog">Каталог</a>
          <a href="#about">О нас</a>
        </nav>

        <button className="cart-btn" type="button" onClick={onOpenCart}>
          🛒 Корзина
          {count > 0 && <span className="cart-btn__badge">{count}</span>}
        </button>
      </div>
    </header>
  );
}
