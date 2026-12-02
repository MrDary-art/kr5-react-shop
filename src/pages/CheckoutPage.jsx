import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import OrderTotals from "../components/OrderTotals";
import { useShop } from "../context/ShopContext";
import { formatPrice } from "../lib/format";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  fulfillment: "delivery",
  address: "",
  date: "",
  pickupTime: "12:00–14:00",
  comment: "",
  consent: false
};

const today = new Date().toISOString().slice(0, 10);

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Введите имя — не меньше двух символов.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Введите корректный email.";
  if (form.phone.replace(/\D/g, "").length < 10) errors.phone = "Введите номер минимум из 10 цифр.";
  if (form.fulfillment === "delivery") {
    if (form.address.trim().length < 8) errors.address = "Укажите улицу, дом и квартиру при необходимости.";
    if (!form.date) errors.date = "Выберите дату доставки.";
  }
  if (!form.consent) errors.consent = "Подтвердите согласие на обработку данных.";
  return errors;
}

export default function CheckoutPage() {
  const { lines, subtotal, discount, createOrder } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const deliveryFee = useMemo(() => form.fulfillment === "delivery" && subtotal - discount < 5000 ? 490 : 0, [form.fulfillment, subtotal, discount]);

  if (lines.length === 0) return <main className="page-shell section-block"><div className="empty-state"><h1>Сначала выберите букет</h1><p>После этого здесь появится форма оформления заказа.</p><Link className="button button--primary" to="/catalog">Перейти в каталог</Link></div></main>;

  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };
  const blur = (event) => setErrors((current) => ({ ...current, [event.target.name]: validate(form)[event.target.name] }));
  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    createOrder(form);
    navigate("/order/success");
  };

  return (
    <main className="page-shell section-block">
      <header className="page-heading"><p className="script-accent">почти готово</p><h1>Как передать подарок?</h1><p>Выберите доставку или самовывоз, затем оставьте контакты для подтверждения.</p></header>
      <div className="checkout-layout">
        <form className="order-form" noValidate onSubmit={submit}>
          {Object.keys(errors).length > 0 && <div className="error-summary" role="alert" tabIndex="-1"><h2>Проверьте данные заказа</h2><p>Исправьте выделенные поля и попробуйте снова.</p></div>}
          <fieldset className="fulfillment-choice"><legend>Способ получения</legend><div className="choice-grid"><label className={form.fulfillment === "delivery" ? "choice-card choice-card--active" : "choice-card"}><input type="radio" name="fulfillment" value="delivery" checked={form.fulfillment === "delivery"} onChange={update} /><span><strong>Доставка</strong><small>{deliveryFee === 0 ? "Бесплатно от 5 000 ₽" : "490 ₽ при заказе до 5 000 ₽"}</small></span></label><label className={form.fulfillment === "pickup" ? "choice-card choice-card--active" : "choice-card"}><input type="radio" name="fulfillment" value="pickup" checked={form.fulfillment === "pickup"} onChange={update} /><span><strong>Самовывоз</strong><small>Сегодня из мастерской на Мирной, 12</small></span></label></div></fieldset>
          <div className="form-section"><h2>Ваши контакты</h2><div className="form-grid"><Field label="Имя" name="name" value={form.name} onChange={update} onBlur={blur} error={errors.name} autoComplete="name" /><Field label="Email" name="email" type="email" value={form.email} onChange={update} onBlur={blur} error={errors.email} autoComplete="email" /><Field label="Телефон" name="phone" type="tel" value={form.phone} onChange={update} onBlur={blur} error={errors.phone} autoComplete="tel" placeholder="+7 999 000-00-00" /></div></div>
          {form.fulfillment === "delivery" ? <div className="form-section"><h2>Доставка</h2><div className="form-grid"><Field className="field-group--wide" label="Адрес" name="address" value={form.address} onChange={update} onBlur={blur} error={errors.address} autoComplete="street-address" /><Field label="Дата" name="date" type="date" min={today} value={form.date} onChange={update} onBlur={blur} error={errors.date} /><div className="field-group"><label htmlFor="delivery-time">Интервал</label><select id="delivery-time" name="pickupTime" value={form.pickupTime} onChange={update}><option>10:00–13:00</option><option>13:00–16:00</option><option>16:00–19:00</option></select></div></div></div> : <div className="pickup-note"><strong>Самовывоз из мастерской</strong><span>ул. Мирная, 12 · сегодня с 10:00 до 20:00</span><label htmlFor="pickup-time">Удобное время</label><select id="pickup-time" name="pickupTime" value={form.pickupTime} onChange={update}><option>12:00–14:00</option><option>14:00–16:00</option><option>16:00–18:00</option></select></div>}
          <div className="form-section"><div className="field-group"><label htmlFor="order-comment">Комментарий флористу</label><textarea id="order-comment" name="comment" rows="4" value={form.comment} onChange={update} placeholder="Например, добавить записку или не использовать лилии" /></div></div>
          <label className="consent"><input name="consent" type="checkbox" checked={form.consent} onChange={update} onBlur={blur} aria-invalid={Boolean(errors.consent)} /><span>Я согласен(а) на обработку данных для связи по заказу.</span></label>{errors.consent && <p className="field-error">{errors.consent}</p>}
          <button className="button button--primary" type="submit">Подтвердить оформление</button>
        </form>
        <aside className="order-summary"><h2>Ваш заказ</h2><ul className="summary-lines">{lines.map((line) => <li key={`${line.lineType}-${line.id}`}><span>{line.name} × {line.quantity}</span><strong>{formatPrice(line.price * line.quantity)}</strong></li>)}</ul><OrderTotals subtotal={subtotal} discount={discount} deliveryFee={deliveryFee} /><p className="summary-note">Платёж не проводится: это учебная имитация оформления заказа.</p></aside>
      </div>
    </main>
  );
}

function Field({ label, name, value, onChange, onBlur, error, className = "", ...props }) {
  return <div className={`field-group ${className}`}><label htmlFor={`field-${name}`}>{label} *</label><input id={`field-${name}`} name={name} value={value} onChange={onChange} onBlur={onBlur} aria-invalid={Boolean(error)} aria-describedby={error ? `error-${name}` : undefined} {...props} />{error && <p className="field-error" id={`error-${name}`}>{error}</p>}</div>;
}
