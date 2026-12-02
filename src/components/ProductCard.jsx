import { Link } from "react-router";
import RatingStars from "./RatingStars";
import { formatPrice, imageUrl } from "../lib/format";
import { getProductStatus } from "../data/products";

export default function ProductCard({ product, onAdd }) {
  const status = getProductStatus(product);
  return (
    <article className="product-card">
      <Link className="product-card__media" to={`/catalog/${product.id}`} aria-label={`Открыть ${product.name}`}>
        <img src={imageUrl(product.cardImage || product.image)} alt={product.alt} />
        <span className="product-card__badge">{product.badge}</span>
      </Link>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span className={`stock stock--${product.available ? "available" : "unavailable"}`}>{status}</span>
          <RatingStars value={product.rating} />
        </div>
        <h3><Link to={`/catalog/${product.id}`}>{product.name}</Link></h3>
        <p>{product.composition}</p>
        <div className="product-card__footer">
          <strong>{formatPrice(product.price)}</strong>
          <button className="button button--primary" type="button" onClick={() => onAdd(product.id)} disabled={!product.available}>
            {product.available ? "В корзину" : "Нет в наличии"}
          </button>
        </div>
      </div>
    </article>
  );
}
