import { useMemo, useState } from 'react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import PageHeading from '../components/PageHeading';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';

export default function Products() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const filtered = useMemo(() => {
    const result = products.filter(product =>
      (category === 'All' || product.category === category) &&
      `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase())
    );
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'popular') result.sort((a, b) => b.popularity - a.popularity);
    return result;
  }, [category, query, sort]);

  return (
    <section className="shop-section">
      <PageHeading title="Your everyday market" description="Thoughtful picks for the kitchen, the home, and everything in between." />
      <div className="catalog-controls"><SearchBar value={query} onChange={setQuery} /><label className="sort-control">Sort by<select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="popular">Popularity</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
      <div className="filters category-links">
        {['All', ...categories.map(item => item.name)].map(name => <button key={name} type="button" className={`filter${category === name ? ' active' : ''}`} onClick={() => setCategory(name)}>{name}</button>)}
      </div>
      <p className="results-count">{filtered.length} fresh finds</p>
      <ProductGrid items={filtered} />
    </section>
  );
}
