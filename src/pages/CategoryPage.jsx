import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import PageHeading from '../components/PageHeading';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';

export default function CategoryPage({ categorySlug }) {
  const params = useParams();
  const requestedSlug = categorySlug || params.categorySlug;
  const slug = ({ dairy: 'dairy-products', bakery: 'bakery-products', household: 'household-essentials' })[requestedSlug] || requestedSlug;
  const category = categories.find(item => item.slug === slug);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const items = useMemo(() => {
    const result = products.filter(product => category && product.category === category.name &&
      `${product.name} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    if (sort === 'popular') result.sort((a, b) => b.popularity - a.popularity);
    return result;
  }, [category, query, sort]);
  if (!category) return <section className="shop-section"><PageHeading title="Category not found" description="Choose a department to discover fresh finds." /><div className="filters category-links">{categories.map(item => <Link className="filter" key={item.slug} to={`/category/${item.slug}`}>{item.name}</Link>)}</div></section>;

  return (
    <section className="shop-section">
      <PageHeading title={category.name} description={category.description} eyebrow={`SHOP ${category.name.toUpperCase()}`} />
      <div className="catalog-controls"><SearchBar value={query} onChange={setQuery} placeholder={`Search ${category.name.toLowerCase()}...`} /><label className="sort-control">Sort by<select value={sort} onChange={event => setSort(event.target.value)}><option value="popular">Popularity</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div>
      <div className="filters category-links">{categories.map(item => <Link className={`filter${item.slug === category.slug ? ' active' : ''}`} key={item.slug} to={`/category/${item.slug}`}>{item.name}</Link>)}</div>
      <p className="results-count">{items.length} products in {category.name}</p>
      <ProductGrid items={items} />
    </section>
  );
}
