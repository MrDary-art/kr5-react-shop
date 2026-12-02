import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { imageUrl } from "../lib/format";
import { useShop } from "../context/ShopContext";

export default function HomePage() {
  const { addProduct } = useShop();
  const featured = products.filter((product) => product.featured < 4).sort((a, b) => a.featured - b.featured);
  return (
    <>
      <section className="hero page-shell">
        <div className="hero__copy">
          <p className="script-accent">цветы к важному дню</p>
          <h1>Букет, который говорит без лишних слов.</h1>
          <p>Выберите готовую композицию или соберите подарок из деталей — с доставкой или самовывозом.</p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/catalog">Открыть каталог</Link>
            <Link className="button button--quiet" to="/order">Оформить заказ</Link>
          </div>
        </div>
        <div className="hero__visual">
          <span className="hero__word" aria-hidden="true">флора</span>
          <img src={imageUrl("images/hero-bouquet-clean-cutout.png")} alt="Объёмный букет нежных розовых пионов" />
        </div>
      </section>
      <section className="page-shell section-block section-block--intro">
        <div className="section-heading">
          <h2>Выберите настроение, а детали доверьте нам.</h2>
          <p>Каждый букет можно дополнить открыткой, вазой или сладким подарком уже в карточке товара.</p>
        </div>
      </section>
      <section className="page-shell section-block" aria-labelledby="featured-title">
        <div className="section-heading section-heading--row">
          <div><h2 id="featured-title">Выбор флориста</h2><p>Три букета, с которых удобно начать.</p></div>
          <Link className="text-link" to="/catalog">Весь каталог</Link>
        </div>
        <div className="product-grid product-grid--featured">
          {featured.map((product) => <ProductCard key={product.id} product={product} onAdd={addProduct} />)}
        </div>
      </section>
    </>
  );
}
