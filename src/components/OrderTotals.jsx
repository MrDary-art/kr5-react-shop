import { formatPrice } from "../lib/format";

export default function OrderTotals({ subtotal, discount = 0, deliveryFee = null }) {
  const total = subtotal - discount + (deliveryFee ?? 0);
  return (
    <dl className="order-totals">
      <div><dt>Товары и дополнения</dt><dd>{formatPrice(subtotal)}</dd></div>
      {discount > 0 && <div className="order-totals__discount"><dt>Скидка по промокоду</dt><dd>−{formatPrice(discount)}</dd></div>}
      {deliveryFee !== null && <div><dt>Доставка</dt><dd>{deliveryFee === 0 ? "Бесплатно" : formatPrice(deliveryFee)}</dd></div>}
      <div className="order-totals__total"><dt>Итого</dt><dd>{formatPrice(total)}</dd></div>
    </dl>
  );
}
