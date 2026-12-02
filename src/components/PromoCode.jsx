import { useState } from "react";
import { useShop } from "../context/ShopContext";

export default function PromoCode() {
  const { promoCode, promo, applyPromo, clearPromo } = useShop();
  const [code, setCode] = useState(promoCode);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    const result = applyPromo(code);
    setError(!result.ok);
    setMessage(result.message);
  };

  if (promo) {
    return (
      <div className="promo-result" role="status">
        <div><strong>{promoCode}</strong><span>{promo.label}</span></div>
        <button type="button" className="text-button" onClick={() => { clearPromo(); setCode(""); setMessage(""); }}>Убрать</button>
      </div>
    );
  }

  return (
    <form className="promo-form" onSubmit={submit} noValidate>
      <label htmlFor="promo-code">Промокод</label>
      <div>
        <input id="promo-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder="FLOWERS10" aria-invalid={error} aria-describedby="promo-message" />
        <button className="button button--quiet" type="submit">Применить</button>
      </div>
      <p id="promo-message" className={error ? "field-error" : "form-message"} aria-live="polite">{message || "FLOWERS10 — скидка 10% на букеты"}</p>
    </form>
  );
}
