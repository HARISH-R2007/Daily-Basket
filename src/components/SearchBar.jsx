import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search fruits, vegetables, pantry essentials...' }) {
  return (
    <label className="search search-page">
      <Search size={18} />
      <input value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} aria-label="Search products" />
      {value && <button className="clear-search" type="button" onClick={() => onChange('')} aria-label="Clear search"><X size={16} /></button>}
    </label>
  );
}
