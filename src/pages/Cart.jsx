import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import PageHeading from '../components/PageHeading';

export default function Cart() {
  const { cart, total, changeQty, removeFromCart } = useCart();
  const navigate = useNavigate();
  return (
    <section className="shop-section cart-page">
      <PageHeading title="Your basket" description="Your fresh finds, all in one place. Make it just right." />
      {!cart.length ? <div className="empty-cart page-empty"><span>🧺</span><h3>Your basket is ready for something good</h3><p>Browse the market and add a few everyday favourites.</p><Link className="shop-link" to="/products">Browse the market <ArrowRight size={16} /></Link></div> : (
        <div className="cart-layout">
          <div className="cart-items">{cart.map(item => <CartItem key={item.id} item={item} onChangeQty={changeQty} onRemove={removeFromCart} />)}<Link className="continue-shopping" to="/products">← Continue shopping</Link></div>
          <aside className="order-card">
            <h2>Basket summary</h2><div className="summary-row"><span>Subtotal ({cart.reduce((sum, item) => sum + item.qty, 0)} items)</span><strong>₹{total}</strong></div>
            <div className="summary-row"><span>Delivery</span><strong className={total >= 499 ? 'free-delivery' : ''}>{total >= 499 ? 'FREE' : 'At checkout'}</strong></div>
            {total < 499 && <p className="delivery-hint">Add ₹{499 - total} more for free delivery.</p>}
            <div className="cart-total"><span>Estimated total</span><strong>₹{total}</strong></div>
            <button className="checkout" onClick={() => navigate('/address')}>Continue to delivery <ArrowRight size={16} /></button>
            <p className="secure-note">No payment required for this demo order.</p>
          </aside>
        </div>
      )}
    </section>
  );
}
