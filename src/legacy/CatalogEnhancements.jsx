import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";

const OPTIONS = {
  availability: [{ value: "all", label: "Любое наличие" }, { value: "available", label: "В наличии" }, { value: "unavailable", label: "Нет в наличии" }],
  rating: [{ value: 0, label: "Любой рейтинг" }, { value: 4.5, label: "От 4,5" }, { value: 4.8, label: "От 4,8" }]
};

function FilterSelect({ name, label, value, options, open, onOpen, onChange }) {
  const field = useRef(null);
  const button = useRef(null);
  const listId = `react-filter-${name}-options`;
  const labelId = `react-filter-${name}-label`;
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const dismiss = (event) => { if (!field.current?.contains(event.target)) onOpen(null); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, onOpen]);

  const handleKeys = (event) => {
    if (event.key === "Escape") { event.preventDefault(); onOpen(null); button.current?.focus(); return; }
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const items = [...field.current.querySelectorAll('[role="option"]')];
    const current = items.indexOf(document.activeElement);
    const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : Math.max(0, Math.min(items.length - 1, current + (event.key === "ArrowDown" ? 1 : -1)));
    items[next]?.focus();
  };

  return <div ref={field} className={`field-group field-group--select react-filter-field${open ? " is-open" : ""}`} onKeyDown={handleKeys}>
    <span className="react-filter-label" id={labelId}>{label}</span>
    <button ref={button} className="custom-select__trigger" type="button" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-labelledby={`${labelId} react-filter-${name}-value`} onClick={() => onOpen(open ? null : name)} onKeyDown={(event) => { if (["ArrowDown", "ArrowUp"].includes(event.key) && !open) { event.preventDefault(); onOpen(name); requestAnimationFrame(() => field.current?.querySelector('[aria-selected="true"]')?.focus()); } }}>
      <span id={`react-filter-${name}-value`}>{selected?.label}</span><svg aria-hidden="true" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5" /></svg>
    </button>
    <ul className="custom-select__options" id={listId} role="listbox" aria-labelledby={labelId} hidden={!open}>{options.map((option) => <li key={option.value}><button type="button" role="option" aria-selected={option.value === value} onClick={() => { onChange(option.value); onOpen(null); button.current?.focus(); }}>{option.label}</button></li>)}</ul>
  </div>;
}

export function Filters({ onChange }) {
  const [filters, setFilters] = useState({ availability: "all", rating: 0 });
  const [open, setOpen] = useState(null);
  const change = (key, value) => { const next = { ...filters, [key]: value }; setFilters(next); onChange(next); };
  const openFilter = (name) => { if (name) document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); setOpen(name); };
  return <><FilterSelect name="availability" label="Наличие" value={filters.availability} options={OPTIONS.availability} open={open === "availability"} onOpen={openFilter} onChange={(value) => change("availability", value)} /><FilterSelect name="rating" label="Рейтинг" value={filters.rating} options={OPTIONS.rating} open={open === "rating"} onOpen={openFilter} onChange={(value) => change("rating", value)} /></>;
}

export function mountCatalogEnhancements(controls, grid, onChange, onMore) {
  const filters = document.createElement("div");
  filters.className = "react-catalog-filters";
  controls.insertBefore(filters, controls.querySelector('[type="reset"]'));
  const more = document.createElement("div");
  more.className = "react-show-more";
  grid.insertAdjacentElement("afterend", more);
  const filterRoot = createRoot(filters);
  const moreRoot = createRoot(more);
  let version = 0;
  const renderFilters = () => filterRoot.render(<Filters key={version} onChange={onChange} />);
  renderFilters();
  controls.addEventListener("reset", () => { version += 1; renderFilters(); onChange({ availability: "all", rating: 0 }); });
  return (visible) => moreRoot.render(visible ? <button className="button button--quiet" type="button" onClick={onMore}>Показать ещё</button> : null);
}
