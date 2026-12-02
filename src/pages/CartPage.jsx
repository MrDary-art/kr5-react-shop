import { Link } from "react-router";
import PromoCode from "../components/PromoCode";
import OrderTotals from "../components/OrderTotals";
import { useShop } from "../context/ShopContext";
import { formatPrice, imageUrl } from "../lib/format";

export default function CartPage() {
  const { lines, subtotal, discount, changeProductQuantity, changeExtraQuantity } = useShop();

  if (lines.length === 0) {
    return <main className="page-shell section-block"><div className="empty-state"><h1>В корзине пока тихо</h1><p>Добавьте букет или небольшой подарок — они появятся здесь.</p><Link className="button button--primary" to="/catalog">Выбрать букет</Link></div></main>;
  }

  const changeQuantity = (line, delta) => line.lineType === "product"
    ? changeProductQuantity(line.id, delta)
    : changeExtraQuantity(line.id, delta);

  return (
    <main className="page-shell section-block">
      <header className="page-heading"><p className="script-accent">ваш выбор</p><h1>Корзина</h1><p>Проверьте состав подарка и примените промокод перед оформлением.</p></header>
      <div className="cart-layout">
        <section className="cart-lines" aria-label="Состав корзины">
          {lines.map((line) => <article className="cart-line" key={`${line.lineType}-${line.id}`}>
            {line.lineType === "product" ? <img src={imageUrl(line.cardImage || line.image)} alt="" /> : <div className="cart-line__extra" aria-hidden="true">+1</div>}
            <div className="cart-line__details"><h2>{line.name}</h2><p>{line.lineType === "product" ? line.composition : line.description}</p><strong>{formatPrice(line.price)}</strong></div>
            <div className="quantity-control" aria-label={`Количество: ${line.name}`}><button type="button" onClick={() => changeQuantity(line, -1)} aria-label={`Убрать один ${line.name}`}>−</button><output>{line.quantity}</output><button type="button" onClick={() => changeQuantity(line, 1)} aria-label={`Добавить ещё ${line.name}`}>+</button></div>
            <strong className="cart-line__total">{formatPrice(line.price * line.quantity)}</strong>
          </article>)}
        </section>
        <aside className="cart-summary" aria-label="Сумма заказа">
          <h2>Итог заказа</h2>
          <PromoCode />
          <OrderTotals subtotal={subtotal} discount={discount} />
          <Link className="button button--primary button--full" to="/order">Перейти к оформлению</Link>
          <p className="summary-note">Оплата после подтверждения состава и способа получения.</p>
        </aside>
      </div>
    </main>
  );
}
