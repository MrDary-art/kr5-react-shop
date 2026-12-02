import { useState } from "react";
import { Link } from "react-router";
import RatingStars, { StarIcon } from "../components/RatingStars";
import { useShop } from "../context/ShopContext";
import { dateLabel, formatPrice } from "../lib/format";

const statuses = ["Принят", "Собирается", "Передан курьеру", "Доставлен"];

export default function OrderSuccessPage() {
  const { lastOrder, advanceOrderStatus, addReview } = useShop();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [reviewError, setReviewError] = useState("");

  if (!lastOrder) return <main className="page-shell section-block"><div className="empty-state"><h1>Заказ ещё не оформлен</h1><p>Выберите букет, чтобы пройти учебный сценарий оформления.</p><Link className="button button--primary" to="/catalog">Перейти в каталог</Link></div></main>;

  const currentStatus = statuses[lastOrder.statusIndex];
  const submitReview = (event) => {
    event.preventDefault();
    if (text.trim().length < 10) { setReviewError("Напишите хотя бы 10 символов — это поможет флористу."); return; }
    addReview({ rating, text: text.trim() });
    setReviewError("");
  };

  return (
    <main className="page-shell section-block success-page">
      <section className="success-hero"><p className="script-accent">заказ принят</p><h1>Спасибо, мы уже бережём ваш повод.</h1><p>Номер заказа <strong>{lastOrder.id}</strong>. {lastOrder.formData.fulfillment === "delivery" ? `Доставка ${lastOrder.formData.date ? dateLabel(lastOrder.formData.date) : "будет согласована"}.` : "Мы подготовим букет к самовывозу."}</p><div className="success-hero__total">Итого <strong>{formatPrice(lastOrder.total)}</strong></div></section>
      <section className="status-panel" aria-labelledby="status-title"><div className="section-heading section-heading--row"><div><h2 id="status-title">Статус заказа</h2><p aria-live="polite">Сейчас: {currentStatus}</p></div>{lastOrder.statusIndex < statuses.length - 1 && <button className="button button--quiet" type="button" onClick={advanceOrderStatus}>Показать следующий статус</button>}</div><div className="order-progress" style={{ "--progress": (lastOrder.statusIndex + 1) / statuses.length }} role="progressbar" aria-valuemin="1" aria-valuemax={statuses.length} aria-valuenow={lastOrder.statusIndex + 1} aria-label={`Статус заказа: ${currentStatus}`}><span className="order-progress__bar" /></div><ol className="status-list">{statuses.map((status, index) => <li key={status} className={index <= lastOrder.statusIndex ? "status-list__item status-list__item--done" : "status-list__item"}><span aria-hidden="true">{index + 1}</span><strong>{status}</strong></li>)}</ol></section>
      <section className="review-section" aria-labelledby="review-title"><div className="section-heading"><h2 id="review-title">Как вам выбор?</h2><p>Учебный отзыв сразу появится в интерфейсе, без отправки на сервер.</p></div>{lastOrder.review ? <article className="submitted-review"><RatingStars value={lastOrder.review.rating} /><p>«{lastOrder.review.text}»</p><span>Спасибо за отзыв!</span></article> : <form className="review-form" onSubmit={submitReview}><fieldset><legend>Ваша оценка</legend><div className="rating-picker">{[1, 2, 3, 4, 5].map((value) => <label key={value}><input type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} /><span><StarIcon /> <span className="visually-hidden">{value} из 5</span></span></label>)}</div></fieldset><label htmlFor="review-text">Текст отзыва</label><textarea id="review-text" value={text} onChange={(event) => setText(event.target.value)} rows="4" placeholder="Что особенно понравилось?" aria-invalid={Boolean(reviewError)} aria-describedby="review-error" />{reviewError && <p className="field-error" id="review-error">{reviewError}</p>}<button className="button button--primary" type="submit">Опубликовать отзыв</button></form>}</section>
      <Link className="text-link success-page__link" to="/catalog">Вернуться в каталог</Link>
    </main>
  );
}
