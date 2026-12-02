import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { giftExtras, formatPrice } from "../../js/data.js";
import { addToCart } from "../../js/store.js";
import { syncFulfillmentFields } from "./fulfillment.js";

export function mountGiftExtras(detail) {
  const container = document.createElement("section");
  container.className = "react-gifts";
  detail.insertAdjacentElement("afterend", container);
  createRoot(container).render(<><h2>С этим букетом покупают</h2><div className="react-gifts__grid">{giftExtras.map((item) => <article key={item.id}><h3>{item.name}</h3><p>{formatPrice(item.price)}</p><button className="button button--quiet" type="button" onClick={() => addToCart(item.id)}>Добавить в корзину</button></article>)}</div></>);
}

export function mountFulfillment(form) {
  const container = document.createElement("div");
  form.prepend(container);
  function Choice() {
    const [value, setValue] = useState("delivery");
    useEffect(() => {
      syncFulfillmentFields(form, value);
    }, [value]);
    return <fieldset className="react-fulfillment"><legend>Способ получения</legend><label><input type="radio" name="fulfillment" value="delivery" checked={value === "delivery"} onChange={(e) => setValue(e.target.value)} /> Доставка</label><label><input type="radio" name="fulfillment" value="pickup" checked={value === "pickup"} onChange={(e) => setValue(e.target.value)} /> Самовывоз</label>{value === "pickup" && <p>Самовывоз: Цветной бульвар, 15. Адрес и дата доставки необязательны.</p>}</fieldset>;
  }
  createRoot(container).render(<Choice />);
}

export function mountOrderSuccess() {
  const container = document.querySelector("[data-react-success]");
  if (!container) return;
  function Success() {
    const [order, setOrder] = useState(() => { try { return JSON.parse(localStorage.getItem("flora-last-order-v1")); } catch { return null; } });
    const [rating, setRating] = useState(5);
    const [review, setReview] = useState("");
    const statuses = ["Принят", "Собирается", "Передан курьеру", "Доставлен"];
    const save = (next) => { localStorage.setItem("flora-last-order-v1", JSON.stringify(next)); setOrder(next); };
    if (!order) return <><h1>Заказ пока не оформлен</h1><a href="/catalog.html">Перейти в каталог</a></>;
    return <><h1>Заказ принят</h1><p>Номер заказа: <strong>{order.id}</strong></p><p>Итого: {formatPrice(order.total)}</p><h2>Статус заказа</h2><div className="react-progress" role="progressbar" aria-label="Статус заказа" aria-valuemin="1" aria-valuemax="4" aria-valuenow={order.status + 1}><span style={{ transform: `scaleX(${(order.status + 1) / 4})` }} /></div><ol className="react-statuses">{statuses.map((status, i) => <li key={status} aria-current={i === order.status ? "step" : undefined}>{status}</li>)}</ol>{order.status < 3 && <button className="button button--quiet" onClick={() => save({ ...order, status: order.status + 1 })}>Показать следующий статус</button>}<h2>Ваш отзыв</h2>{order.review ? <p>Оценка: {order.review.rating} из 5. {order.review.text}</p> : <form onSubmit={(event) => { event.preventDefault(); if (review.trim()) save({ ...order, review: { rating, text: review.trim() } }); }}><fieldset className="react-stars"><legend>Оценка</legend>{[1, 2, 3, 4, 5].map((n) => <label key={n}><input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} /><span aria-hidden="true">{n <= rating ? "★" : "☆"}</span><span className="visually-hidden">{n} из 5</span></label>)}</fieldset><label>Отзыв<textarea required value={review} onChange={(e) => setReview(e.target.value)} /></label><button className="button button--primary">Опубликовать отзыв</button></form>}<p><a href="/catalog.html">Вернуться в каталог</a></p></>;
  }
  createRoot(container).render(<Success />);
}
