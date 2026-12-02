import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { giftExtras, formatPrice, getProduct } from "../../js/data.js";
import { addToCart } from "../../js/store.js";
import { syncFulfillmentFields } from "./fulfillment.js";

export function GiftExtras() {
  const [lastAdded, setLastAdded] = useState(null);
  return <section className="react-gifts" aria-labelledby="gift-extras-title">
    <div className="react-gifts__heading">
      <div><p className="react-gifts__eyebrow">Маленькие детали</p><h2 id="gift-extras-title">С этим букетом покупают</h2></div>
      <p>Дополните цветы чем-то особенным — и подарок станет ещё личнее.</p>
    </div>
    <div className="react-gifts__grid">
      {giftExtras.map((item) => <article key={item.id} className="gift-card">
        <div className="gift-card__image"><img src={item.image} alt={item.alt} loading="lazy" width="1254" height="1254" /></div>
        <div className="gift-card__content"><h3>{item.name}</h3><p>{item.composition}</p><div className="gift-card__footer"><strong>{formatPrice(item.price)}</strong><button className="gift-card__add" type="button" onClick={() => { addToCart(item.id); setLastAdded(item.id); }} aria-label={`Добавить «${item.name}» в корзину`}>{lastAdded === item.id ? "Добавлено ✓" : "Добавить"}</button></div></div>
      </article>)}
    </div>
    <p className="react-sr-only" role="status">{lastAdded ? `${giftExtras.find((item) => item.id === lastAdded)?.name} добавлено в корзину` : ""}</p>
  </section>;
}

export function mountGiftExtras(detail) {
  const container = document.createElement("div");
  detail.insertAdjacentElement("afterend", container);
  createRoot(container).render(<GiftExtras />);
}

function FulfillmentIcon({ type }) {
  return type === "delivery"
    ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h11v11H3zM14 9h3.5l3 3v4H14z"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>
    : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 1.4 2.5 2.5 4 0 1.5 2.5 3.5 2.5 5 0 1.5 2.5 3.5 2.5 5 0 1.5 2.5 4 1.4 4 0M9 20v-6h6v6"/></svg>;
}

export function mountFulfillment(form) {
  const container = document.createElement("div");
  form.prepend(container);
  function Choice() {
    const [value, setValue] = useState("delivery");
    useEffect(() => { syncFulfillmentFields(form, value); }, [value]);
    const options = [
      { id: "delivery", title: "Доставка", description: "Бережно привезём букет по указанному адресу." },
      { id: "pickup", title: "Самовывоз", description: "Заберите букет в нашей мастерской." }
    ];
    return <fieldset className="react-fulfillment">
      <legend>Способ получения</legend>
      <p className="react-fulfillment__intro">Как вам удобнее получить заказ?</p>
      <div className="react-fulfillment__choices">{options.map((option) => <label key={option.id} className={`fulfillment-card${value === option.id ? " fulfillment-card--selected" : ""}`}>
        <input type="radio" name="fulfillment" value={option.id} checked={value === option.id} onChange={(event) => setValue(event.target.value)} />
        <span className="fulfillment-card__icon"><FulfillmentIcon type={option.id} /></span>
        <span className="fulfillment-card__copy"><strong>{option.title}</strong><small>{option.description}</small></span>
        <span className="fulfillment-card__indicator" aria-hidden="true" />
      </label>)}</div>
      {value === "pickup" && <div className="react-fulfillment__pickup"><strong>Цветной бульвар, 15</strong><span>Москва · ежедневно 09:00–21:00</span></div>}
    </fieldset>;
  }
  createRoot(container).render(<Choice />);
}

const STATUS_LABELS = ["Принят", "Собирается", "Передан курьеру", "Доставлен"];

export function Success() {
  const [order, setOrder] = useState(() => { try { return JSON.parse(localStorage.getItem("flora-last-order-v1")); } catch { return null; } });
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const save = (next) => { localStorage.setItem("flora-last-order-v1", JSON.stringify(next)); setOrder(next); };
  if (!order) return <section className="success-empty"><div className="success-empty__icon" aria-hidden="true">✦</div><h1>Здесь пока тихо</h1><p>Когда вы оформите заказ, здесь появятся его номер и статус.</p><a className="button button--primary" href="/catalog.html">Выбрать букет</a></section>;
  const statusIndex = Math.max(0, Math.min(STATUS_LABELS.length - 1, Number(order.status) || 0));
  const pickup = order.data?.fulfillment === "pickup";
  const lines = Array.isArray(order.items) ? order.items : [];
  return <>
    <section className="success-intro" aria-labelledby="success-title">
      <div className="success-intro__copy"><div className="success-intro__badge"><span aria-hidden="true">✓</span> Заказ принят</div><h1 id="success-title">Спасибо за доверие.</h1><p>Мы уже готовимся к вашему важному моменту. Все детали заказа — здесь.</p><div className="success-intro__meta"><div><span>Номер заказа</span><strong>{order.id}</strong></div><div><span>Способ получения</span><strong>{pickup ? "Самовывоз" : "Доставка"}</strong></div><div><span>Итого</span><strong>{formatPrice(order.total)}</strong></div></div></div>
      <div className="success-intro__visual" aria-hidden="true"><span>с любовью</span><img src="/images/hero-bouquet-clean-cutout.png" alt="" /></div>
    </section>
    <div className="success-layout">
      <div className="success-layout__primary">
        <section className="success-panel success-status" aria-labelledby="success-status-title">
          <div className="success-panel__heading"><div><p className="success-panel__eyebrow">Ваш заказ</p><h2 id="success-status-title">Следим за каждым шагом</h2><p>Сейчас: <strong aria-live="polite">{STATUS_LABELS[statusIndex]}</strong></p></div><span className="success-status__badge">{statusIndex + 1} / 4</span></div>
          <div className="react-progress" role="progressbar" aria-label="Статус заказа" aria-valuemin="1" aria-valuemax="4" aria-valuenow={statusIndex + 1} aria-valuetext={STATUS_LABELS[statusIndex]}><span style={{ transform: `scaleX(${(statusIndex + 1) / 4})` }} /></div>
          <ol className="react-statuses">{STATUS_LABELS.map((status, index) => <li key={status} className={index <= statusIndex ? "is-done" : ""} aria-current={index === statusIndex ? "step" : undefined}><span className="react-statuses__dot" aria-hidden="true">{index < statusIndex ? "✓" : index + 1}</span><span>{status}</span></li>)}</ol>
          {statusIndex < 3 && <button className="button button--quiet success-status__next" type="button" onClick={() => save({ ...order, status: statusIndex + 1 })}>Показать следующий статус <span aria-hidden="true">→</span></button>}
        </section>
        <section className="success-panel success-review" aria-labelledby="success-review-title">
          <div className="success-review__heading"><p className="success-panel__eyebrow">Ваши впечатления</p><h2 id="success-review-title">Как вам выбор?</h2><p>Поделитесь впечатлением — нам важны ваши слова.</p></div>
          {order.review ? <div className="success-review__published"><div className="success-review__stars" aria-label={`Оценка ${order.review.rating} из 5`}>{"★".repeat(order.review.rating)}{"☆".repeat(5 - order.review.rating)}</div><blockquote>«{order.review.text}»</blockquote><p>Спасибо, ваш отзыв сохранён.</p></div> : <form className="success-review__form" onSubmit={(event) => { event.preventDefault(); if (review.trim()) save({ ...order, review: { rating, text: review.trim() } }); }}>
            <fieldset className="react-stars"><legend>Ваша оценка</legend><div className="react-stars__row">{[1, 2, 3, 4, 5].map((n) => <label key={n} className="react-stars__option"><input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} /><span aria-hidden="true">{n <= rating ? "★" : "☆"}</span><span className="react-sr-only">{n} из 5</span></label>)}<span className="react-stars__caption">{rating} из 5</span></div></fieldset>
            <label htmlFor="success-review-text">Ваш отзыв</label><textarea id="success-review-text" required value={review} onChange={(event) => setReview(event.target.value)} placeholder="Расскажите, что вам понравилось" rows="4" /><button className="button button--primary success-review__submit" type="submit">Опубликовать отзыв</button>
          </form>}
        </section>
      </div>
      <aside className="success-summary" aria-label="Состав заказа"><p className="success-summary__eyebrow">Собрано для вас</p><h2>Ваш заказ</h2><ul>{lines.map((line) => { const item = getProduct(line.id); return item && <li key={line.id}><img src={`/${item.cardImage || item.image}`} alt="" loading="lazy" width="72" height="72" /><div><strong>{item.name}</strong><span>{line.quantity} шт. · {formatPrice(item.price * line.quantity)}</span></div></li>; })}</ul><div className="success-summary__total"><span>Итого</span><strong>{formatPrice(order.total)}</strong></div><p>Номер заказа сохранён в этом браузере.</p><a className="success-summary__link" href="/catalog.html">Вернуться в каталог <span aria-hidden="true">↗</span></a></aside>
    </div>
  </>;
}

export function mountOrderSuccess() {
  const container = document.querySelector("[data-react-success]");
  if (container) createRoot(container).render(<Success />);
}
