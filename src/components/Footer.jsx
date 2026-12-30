import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/"><span className="brand-icon"><ShoppingMark /></span><span>daily<span className="brand-accent">basket</span></span></Link>
          <p>Everyday goodness, picked fresh and brought right to your door.</p>
          <span className="footer-promise"><Leaf size={15} /> Fresh choices. Thoughtful delivery.</span>
        </div>
        <div><h3>Explore</h3><Link to="/products">All products</Link><Link to="/search">Search products</Link><Link to="/category/fruits">Fresh produce</Link><Link to="/category/grocery-staples">Pantry staples</Link></div>
        <div><h3>Your basket</h3><Link to="/cart">Shopping cart</Link><Link to="/summary">Order summary</Link><Link to="/profile">My account</Link><Link to="/login">Sign in</Link></div>
        <div className="contact-block"><h3>We're here to help</h3><p><MapPin size={15} /> 21 Green Market Road, Bengaluru</p><p><Phone size={15} /> +91 80 4567 8900</p><p><Mail size={15} /> hello@dailybasket.in</p></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Daily Basket. Made for everyday living.</span><span>Freshness in every basket.</span></div>
    </footer>
  );
}

function ShoppingMark() {
  return <span aria-hidden="true">🧺</span>;
}
