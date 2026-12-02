import { createRoot } from "react-dom/client";
import { useState } from "react";

function Filters({ onChange }) {
  const [filters, setFilters] = useState({ availability: "all", rating: 0 });
  const change = (key, value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onChange(next);
  };
  return <div className="react-catalog-filters">
    <label>Наличие<select value={filters.availability} onChange={(e) => change("availability", e.target.value)}><option value="all">Любое</option><option value="available">В наличии</option><option value="unavailable">Нет в наличии</option></select></label>
    <label>Рейтинг<select value={filters.rating} onChange={(e) => change("rating", Number(e.target.value))}><option value="0">Любой</option><option value="4.5">От 4,5</option><option value="4.8">От 4,8</option></select></label>
  </div>;
}

export function mountCatalogEnhancements(controls, grid, onChange, onMore) {
  const filters = document.createElement("div");
  controls.insertAdjacentElement("afterend", filters);
  const more = document.createElement("div");
  more.className = "react-show-more";
  grid.insertAdjacentElement("afterend", more);
  const filterRoot = createRoot(filters);
  const moreRoot = createRoot(more);
  let version = 0;
  const renderFilters = () => filterRoot.render(<Filters key={version} onChange={onChange} />);
  renderFilters();
  controls.addEventListener("reset", () => {
    version += 1;
    renderFilters();
    onChange({ availability: "all", rating: 0 });
  });
  return (visible) => moreRoot.render(visible ? <button className="button button--quiet" type="button" onClick={onMore}>Показать ещё</button> : null);
}
