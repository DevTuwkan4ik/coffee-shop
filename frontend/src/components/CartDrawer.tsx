import { useState } from "react";
import { useCart } from "../cart/CartContext";
import { submitOrder } from "../api";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

type Stage = "cart" | "checkout" | "done";

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, total, count, setQty, remove, clear } = useCart();
  const [stage, setStage] = useState<Stage>("cart");
  const [customer, setCustomer] = useState("");
  const [address, setAddress] = useState("");
  const [orderId, setOrderId] = useState<number | undefined>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitOrder({
      customer,
      address,
      items: items.map((i) => ({ id: i.product.id, qty: i.qty })),
      total,
    });
    setSubmitting(false);
    if (res.ok) {
      setOrderId(res.id);
      setStage("done");
      clear();
    }
  }

  function handleClose() {
    onClose();
    // сбрасываем состояние формы после закрытия
    setTimeout(() => {
      setStage("cart");
      setCustomer("");
      setAddress("");
      setOrderId(undefined);
    }, 200);
  }

  return (
    <>
      <div
        className={`overlay${open ? " is-open" : ""}`}
        onClick={handleClose}
        aria-hidden="true"
      />
      <aside className={`drawer${open ? " is-open" : ""}`} aria-label="Корзина">
        <div className="drawer__head">
          <h2>{stage === "checkout" ? "Оформление" : "Корзина"}</h2>
          <button className="drawer__close" type="button" onClick={handleClose}>
            ×
          </button>
        </div>

        {stage === "cart" && (
          <>
            {count === 0 ? (
              <p className="drawer__empty">Корзина пуста ☕</p>
            ) : (
              <>
                <div className="drawer__items">
                  {items.map((i) => (
                    <div className="line" key={i.product.id}>
                      <span className="line__emoji">{i.product.emoji}</span>
                      <div className="line__info">
                        <span className="line__name">{i.product.name}</span>
                        <span className="line__price">
                          {i.product.price.toLocaleString("ru-RU")} ₽
                        </span>
                      </div>
                      <div className="line__qty">
                        <button type="button" onClick={() => setQty(i.product.id, i.qty - 1)}>
                          −
                        </button>
                        <span>{i.qty}</span>
                        <button type="button" onClick={() => setQty(i.product.id, i.qty + 1)}>
                          +
                        </button>
                      </div>
                      <button
                        className="line__remove"
                        type="button"
                        aria-label="Удалить"
                        onClick={() => remove(i.product.id)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <div className="drawer__foot">
                  <div className="drawer__total">
                    <span>Итого</span>
                    <strong>{total.toLocaleString("ru-RU")} ₽</strong>
                  </div>
                  <button
                    className="btn-primary"
                    type="button"
                    onClick={() => setStage("checkout")}
                  >
                    Оформить заказ
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {stage === "checkout" && (
          <form className="checkout" onSubmit={handleSubmit}>
            <label className="field">
              <span>Имя</span>
              <input
                type="text"
                required
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              />
            </label>
            <label className="field">
              <span>Адрес доставки</span>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </label>
            <div className="drawer__total">
              <span>К оплате</span>
              <strong>{total.toLocaleString("ru-RU")} ₽</strong>
            </div>
            <button className="btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Отправка…" : "Подтвердить заказ"}
            </button>
            <button className="btn-link" type="button" onClick={() => setStage("cart")}>
              ← Назад в корзину
            </button>
          </form>
        )}

        {stage === "done" && (
          <div className="done">
            <div className="done__icon">✅</div>
            <h3>Заказ оформлен!</h3>
            <p>
              Спасибо за заказ{orderId ? ` №${orderId}` : ""}. Мы свяжемся с вами
              для подтверждения.
            </p>
            <button className="btn-primary" type="button" onClick={handleClose}>
              Готово
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
