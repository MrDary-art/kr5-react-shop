import { useState } from "react";
import { Link, NavLink } from "react-router";
import { useShop } from "../context/ShopContext";

const navItems = [
  ["/", "Главная"],
  ["/catalog", "Каталог"],
  ["/order", "Оформление"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { cartCount } = useShop();

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Флора, главная" onClick={() => setOpen(false)}>флора</Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Закрыть" : "Меню"}
      </button>
      <nav className={`site-nav ${open ? "site-nav--open" : ""}`} id="site-nav" aria-label="Основная навигация">
        {navItems.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>
      <Link className="cart-link" to="/cart" aria-label={`Корзина: ${cartCount} ${cartCount === 1 ? "товар" : "товаров"}`}>
        Корзина <span aria-live="polite">{cartCount}</span>
      </Link>
    </header>
  );
}
