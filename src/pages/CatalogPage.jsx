import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { getProducts } from "../api/productsApi";
import CatalogControls, { initialFilters } from "../components/CatalogControls";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

const PAGE_SIZE = 6;

function filterProducts(products, filters) {
  const query = filters.search.trim().toLocaleLowerCase("ru-RU");
  const min = Number(filters.minPrice) || 0;
  const max = Number(filters.maxPrice) || Infinity;
  const rating = filters.rating === "all" ? 0 : Number(filters.rating);

  return products
    .filter((product) => {
      const searchable = `${product.name} ${product.composition} ${product.categoryLabel}`.toLocaleLowerCase("ru-RU");
      const availability = filters.availability === "all"
        || (filters.availability === "available" && product.available)
        || (filters.availability === "low" && product.available && product.stock < 5);
      return (!query || searchable.includes(query))
        && (filters.category === "all" || product.category === filters.category)
        && product.price >= min
        && product.price <= max
        && availability
        && product.rating >= rating;
    })
    .sort((a, b) => {
      if (filters.sort === "price-asc") return a.price - b.price;
      if (filters.sort === "price-desc") return b.price - a.price;
      if (filters.sort === "rating") return b.rating - a.rating;
      if (filters.sort === "name") return a.name.localeCompare(b.name, "ru");
      return a.featured - b.featured;
    });
}

export default function CatalogPage() {
  const { addProduct } = useShop();
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const deferredSearch = useDeferredValue(filters.search);

  const load = () => {
    setStatus("loading");
    setError("");
    getProducts()
      .then((result) => { setProducts(result); setStatus("ready"); })
      .catch(() => { setStatus("error"); setError("Не удалось получить каталог. Проверьте подключение и повторите попытку."); });
  };

  useEffect(() => { load(); }, []);
  useEffect(() => { setVisible(PAGE_SIZE); }, [filters.category, filters.minPrice, filters.maxPrice, filters.availability, filters.rating, filters.sort, deferredSearch]);

  const prepared = useMemo(() => filterProducts(products, { ...filters, search: deferredSearch }), [products, filters, deferredSearch]);
  const shown = prepared.slice(0, visible);

  return (
    <main>
      <header className="page-intro page-shell catalog-intro">
        <div><p className="script-accent">коллекция</p><h1>Букеты с характером.</h1><p>Настройте каталог по бюджету, наличию и рейтингу — без потери живого выбора.</p></div>
        <p className="page-intro__note">12 композиций<br />для важных жестов</p>
      </header>
      <section className="page-shell section-block section-block--catalog" aria-labelledby="catalog-title">
        <CatalogControls filters={filters} onChange={setFilters} onReset={() => setFilters(initialFilters)} />
        <div className="catalog-result-head">
          <div><h2 id="catalog-title">Найденные букеты</h2><p aria-live="polite">{status === "ready" ? `Показываем ${shown.length} из ${prepared.length}` : "Загружаем каталог…"}</p></div>
        </div>
        {status === "loading" && <div className="product-grid" aria-label="Загрузка каталога">{Array.from({ length: 6 }, (_, index) => <div key={index} className="product-skeleton" />)}</div>}
        {status === "error" && <div className="empty-state" role="alert"><h2>Каталог пока недоступен</h2><p>{error}</p><button className="button button--primary" type="button" onClick={load}>Повторить загрузку</button></div>}
        {status === "ready" && prepared.length === 0 && <div className="empty-state"><h2>Таких букетов нет</h2><p>Попробуйте убрать часть фильтров или изменить запрос.</p><button className="button button--primary" type="button" onClick={() => setFilters(initialFilters)}>Показать все</button></div>}
        {status === "ready" && shown.length > 0 && <div className="product-grid">{shown.map((product) => <ProductCard key={product.id} product={product} onAdd={addProduct} />)}</div>}
        {status === "ready" && visible < prepared.length && <div className="show-more"><button className="button button--quiet" type="button" onClick={() => setVisible((count) => count + PAGE_SIZE)}>Показать ещё {Math.min(PAGE_SIZE, prepared.length - visible)}</button></div>}
      </section>
    </main>
  );
}
