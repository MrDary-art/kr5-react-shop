import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="brand">флора</p>
        <p>Букеты, собранные внимательно к вашему важному дню.</p>
      </div>
      <nav aria-label="Навигация в подвале">
        <Link to="/catalog">Каталог</Link>
        <Link to="/cart">Корзина</Link>
        <Link to="/order">Оформление</Link>
      </nav>
      <p>© 2026 Флора. Все права защищены.</p>
    </footer>
  );
}
