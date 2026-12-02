import { categories } from "../data/products";

export const initialFilters = {
  search: "",
  category: "all",
  minPrice: "",
  maxPrice: "",
  availability: "all",
  rating: "all",
  sort: "featured"
};

export default function CatalogControls({ filters, onChange, onReset }) {
  const change = (event) => onChange({ ...filters, [event.target.name]: event.target.value });
  return (
    <form className="catalog-controls" onSubmit={(event) => event.preventDefault()}>
      <div className="field-group field-group--search">
        <label htmlFor="catalog-search">Поиск</label>
        <input id="catalog-search" name="search" type="search" value={filters.search} onChange={change} placeholder="Например, Пионовый сад" />
      </div>
      <div className="field-group">
        <label htmlFor="catalog-category">Категория</label>
        <select id="catalog-category" name="category" value={filters.category} onChange={change}>
          {categories.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="catalog-min-price">Цена от</label>
        <input id="catalog-min-price" name="minPrice" type="number" min="0" inputMode="numeric" value={filters.minPrice} onChange={change} placeholder="0 ₽" />
      </div>
      <div className="field-group">
        <label htmlFor="catalog-max-price">Цена до</label>
        <input id="catalog-max-price" name="maxPrice" type="number" min="0" inputMode="numeric" value={filters.maxPrice} onChange={change} placeholder="7 000 ₽" />
      </div>
      <div className="field-group">
        <label htmlFor="catalog-availability">Наличие</label>
        <select id="catalog-availability" name="availability" value={filters.availability} onChange={change}>
          <option value="all">Любое</option>
          <option value="available">В наличии</option>
          <option value="low">Заканчивается</option>
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="catalog-rating">Рейтинг</label>
        <select id="catalog-rating" name="rating" value={filters.rating} onChange={change}>
          <option value="all">Любой</option>
          <option value="4.5">От 4,5</option>
          <option value="4.8">От 4,8</option>
        </select>
      </div>
      <div className="field-group">
        <label htmlFor="catalog-sort">Сортировка</label>
        <select id="catalog-sort" name="sort" value={filters.sort} onChange={change}>
          <option value="featured">Сначала популярные</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="rating">По рейтингу</option>
          <option value="name">По названию</option>
        </select>
      </div>
      <button className="button button--quiet catalog-controls__reset" type="button" onClick={onReset}>Сбросить</button>
    </form>
  );
}
