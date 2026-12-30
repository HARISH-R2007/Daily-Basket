import { useMemo, useState } from 'react';
import { products } from '../data/products';
import PageHeading from '../components/PageHeading';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';

export default function Search() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const matching = useMemo(() => {
    const result = products.filter(product => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'popular') result.sort((a, b) => b.popularity - a.popularity);
    return result;
  }, [query, sort]);

  return <section className="shop-section"><PageHeading title="Find your fresh" description="Search across our market for your everyday favourites." eyebrow="DISCOVER" /><div className="catalog-controls"><SearchBar value={query} onChange={setQuery} /><label className="sort-control">Sort by<select value={sort} onChange={event => setSort(event.target.value)}><option value="popular">Popularity</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>{query && <p className="results-count">Showing {matching.length} results for “{query}”</p>}<ProductGrid items={matching} /></section>;
}
