import { Link } from 'react-router-dom';
import { ArrowRight, BadgePercent, Clock3, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import CategoryCard from '../components/CategoryCard';
import ProductGrid from '../components/ProductGrid';

export default function Home() {
  const featured = products.slice(0, 8);
  const bestSellers = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const offers = products.filter(product => product.discountPercent >= 12).slice(0, 4);
  const newest = products.slice(-4).reverse();

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Leaf size={15} /> A LITTLE FRESHNESS GOES A LONG WAY</span>
          <h1>Good food.<br /><em>Good day.</em></h1>
          <p>Everyday groceries, carefully picked and delivered to your doorstep. Make room for the good stuff.</p>
          <Link className="shop-link" to="/products">Shop all groceries <ArrowRight size={16} /></Link>
          <div className="hero-trust"><span><Truck size={15} /> Quick delivery</span><span><ShieldCheck size={15} /> Quality checked</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of fresh groceries">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="hero-basket">🧺</div><span className="hero-produce produce-one">🥑</span>
          <span className="hero-produce produce-two">🍊</span><span className="hero-produce produce-three">🥬</span>
          <span className="fresh-tag">PICKED FRESH</span>
        </div>
        <div className="hero-bottom-note"><Clock3 size={14} /> Fresh picks, delivered in a few taps</div>
      </section>

      <section className="benefit-strip">
        <div><span>🌿</span><p><b>Fresh, always</b><small>Quality checked picks</small></p></div>
        <div><span>🚲</span><p><b>At your doorstep</b><small>Convenient delivery</small></p></div>
        <div><span>💚</span><p><b>Good value</b><small>Everyday fair prices</small></p></div>
      </section>

      <section className="shop-section category-section">
        <div className="section-heading"><div><span className="eyebrow">A FRESH START</span><h2>Shop by category</h2><p>Find exactly what your kitchen needs.</p></div><Link className="text-link" to="/products">View everything <ArrowRight size={15} /></Link></div>
        <div className="category-grid">{categories.map(category => <CategoryCard key={category.slug} category={category} />)}</div>
      </section>

      <section className="shop-section">
        <div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Fresh from the market</h2><p>Everyday favourites, picked with care.</p></div><Link className="text-link" to="/products">Shop all <ArrowRight size={15} /></Link></div>
        <ProductGrid items={featured} />
      </section>

      <section className="offer-banner shop-section">
        <div><span className="eyebrow"><BadgePercent size={14} /> A LITTLE SOMETHING EXTRA</span><h2>Make room for<br /><em>more goodness.</em></h2><p>Save on everyday favourites. Good things are even better at a good price.</p><Link className="shop-link" to="/search">Explore today's offers <ArrowRight size={16} /></Link></div>
        <div className="offer-art" aria-hidden="true"><span>🍓</span><span>🍋</span><span>🥑</span><b>GOOD<br />DEAL</b></div>
      </section>

      <ProductSection title="Loved by your neighbours" eyebrow="BEST SELLERS" products={bestSellers} />
      <ProductSection title="The picks everyone's talking about" eyebrow="TRENDING NOW" products={[...products].sort((a, b) => b.rating - a.rating).slice(4, 8)} />
      <ProductSection title="Good finds, better prices" eyebrow="SPECIAL OFFERS" products={offers} />
      <ProductSection title="Fresh additions to the basket" eyebrow="RECENTLY ADDED" products={newest} />
    </>
  );
}

function ProductSection({ title, eyebrow, products: list }) {
  return <section className="shop-section home-product-section"><div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div><Link className="text-link" to="/products">Explore all <ArrowRight size={15} /></Link></div><ProductGrid items={list} /></section>;
}
