import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import PageHeading from '../components/PageHeading';

export default function Profile() {
  const { currentUser } = useAuth();
  const { count, total } = useCart();
  if (!currentUser) return <Navigate to="/login" replace />;
  return <section className="shop-section"><PageHeading title={`Hello, ${currentUser.name}`} description="Your little corner of the Daily Basket." eyebrow="MY ACCOUNT" />
    <div className="profile-card"><div className="profile-avatar">{currentUser.name.slice(0, 1).toUpperCase()}</div><div><h2>{currentUser.name}</h2><p>{currentUser.email}</p></div></div>
    <div className="profile-stats"><div><strong>{count}</strong><span>items in your basket</span></div><div><strong>₹{total}</strong><span>current basket total</span></div></div>
    <div className="profile-actions"><Link className="shop-link" to="/cart">View my basket</Link><Link className="secondary-link" to="/products">Keep shopping</Link></div>
    <p className="form-note">This demo account is stored in this browser session only. Account creation is not connected to a secure backend.</p>
  </section>;
}
