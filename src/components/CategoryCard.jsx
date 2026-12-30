import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  return (
    <Link className="category-card" to={`/category/${category.slug}`}>
      <span className="category-icon">{category.icon}</span>
      <span className="category-name">{category.name}</span>
      <span className="category-arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
