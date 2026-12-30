import ProductCard from './ProductCard';

export default function ProductGrid({ items }) {
  if (!items.length) return <div className="empty page-empty"><span>🔎</span><h3>No matching products</h3><p>Try a different search or category.</p></div>;
  return <div className="product-grid">{items.map(product => <ProductCard key={product.id} product={product} />)}</div>;
}
