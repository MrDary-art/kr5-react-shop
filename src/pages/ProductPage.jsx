import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getProductById } from "../api/productsApi";
import { extras } from "../data/extras";
import { getProductStatus } from "../data/products";
import RatingStars from "../components/RatingStars";
import { formatPrice, imageUrl } from "../lib/format";
import { useShop } from "../context/ShopContext";

export default function ProductPage() {
  const { productId } = useParams();
  const { addProduct, addExtra } = useShop();
  const [product, setProduct] = useState(undefined);

  useEffect(() => {
    setProduct(undefined);
    getProductById(productId).then(setProduct);
  }, [productId]);

  if (product === undefined) return <main className="page-shell section-block"><div className="detail-skeleton" /></main>;
  if (!product) return <main className="page-shell section-block"><div className="empty-state"><h1>Товар не найден</h1><p>Возможно, букет уже ушёл в другую историю.</p><Link className="button button--primary" to="/catalog">Вернуться в каталог</Link></div></main>;

  return (
    <main className="page-shell section-block">
      <Link className="back-link" to="/catalog">← Вернуться в каталог</Link>
      <section className="product-detail">
        <div className="product-detail__media"><img src={imageUrl(product.cardImage || product.image)} alt={product.alt} /></div>
        <div className="product-detail__copy">
          <p className="script-accent">{product.categoryLabel}</p>
          <h1>{product.name}</h1>
          <div className="detail-meta"><span className={`stock stock--${product.available ? "available" : "unavailable"}`}>{getProductStatus(product)}</span><RatingStars value={product.rating} /></div>
          <p className="product-detail__description">{product.description}</p>
          <dl className="product-specs"><div><dt>Состав</dt><dd>{product.composition}</dd></div><div><dt>Размер</dt><dd>{product.size}</dd></div></dl>
          <div className="product-detail__buy"><strong>{formatPrice(product.price)}</strong><button className="button button--primary" type="button" onClick={() => addProduct(product.id)} disabled={!product.available}>{product.available ? "Добавить в корзину" : "Нет в наличии"}</button></div>
        </div>
      </section>
      <section className="recommendations" aria-labelledby="recommendations-title">
        <div className="section-heading"><h2 id="recommendations-title">С этим букетом покупают</h2><p>Небольшие детали, которые делают подарок личным.</p></div>
        <div className="extras-grid">{extras.map((extra) => <article key={extra.id} className="extra-card"><h3>{extra.name}</h3><p>{extra.description}</p><div><strong>{formatPrice(extra.price)}</strong><button className="button button--quiet" type="button" onClick={() => addExtra(extra.id)}>Добавить</button></div></article>)}</div>
      </section>
    </main>
  );
}
