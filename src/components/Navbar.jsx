import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Leaf, Search, ShoppingBasket, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const cart = useCart();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="site-header">
      <div className="topline">
        <p><Leaf size={14} /> Fresh groceries, delivered with care</p>
        <span>Free delivery on orders over ₹499</span>
      </div>
      <div className="topbar">
        <Link className="brand" to="/">
          <span className="brand-icon"><ShoppingBasket size={22} /></span>
          <span>daily<span className="brand-accent">basket</span></span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/search">Discover</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="icon-action search-action" to="/search" aria-label="Open product search"><Search size={18} /></Link>
          {currentUser ? (
            <>
              <Link className="profile-link" to="/profile" aria-label={`My profile for ${currentUser.name}`}><UserRound size={17} /><span>{currentUser.name}</span></Link>
              <button className="logout-button" onClick={() => { logout(); navigate('/'); }}>Sign out</button>
            </>
          ) : <Link className="profile-link" to="/login" aria-label="Sign in"><UserRound size={17} /><span>Sign in</span></Link>}
          <Link className="cart-button" to="/cart">
            <ShoppingBasket size={18} /><span className="cart-label">Basket</span><span className="cart-count">{cart.count}</span>
          </Link>
        </div>
      </div>
      <div className="category-nav" aria-label="Shop categories">
        <div>{['Vegetables', 'Fruits', 'Dairy Products', 'Grocery & Staples', 'Snacks', 'Beverages', 'Bakery Products', 'Meat & Seafood', 'Personal Care', 'Household Essentials'].map((name) => {
          const slug = name.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');
          return <Link key={name} to={`/category/${slug}`}>{name}</Link>;
        })}</div>
      </div>
    </header>
  );
}
