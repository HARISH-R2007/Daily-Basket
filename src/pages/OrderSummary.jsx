import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCheckout } from '../context/CheckoutContext';
import PageHeading from '../components/PageHeading';
import './OrderConfirmation.css';

export default function OrderSummary() {
  const { cart, total, clearCart } = useCart();
  const { address, completeOrder } = useCheckout();
  const navigate = useNavigate();
  const placeOrder = () => {
    if (!address || !cart.length) return;
    completeOrder({ items: cart, total, address });
    clearCart();
    navigate('/order-confirmation');
  };
  return <section className="shop-section"><PageHeading title="A good basket, ready to go" description="Take a final look at your order and delivery details." eyebrow="ORDER REVIEW" />
    {!cart.length ? <div className="summary-box"><p>Your basket is empty, so there is no order to review yet.</p><Link className="shop-link" to="/products">Browse the market</Link></div> : <div className="summary-box">
      {cart.map(item => <div className="summary-row" key={item.id}><span>{item.image} {item.name} · {item.qty} × ₹{item.price}</span><strong>₹{item.price * item.qty}</strong></div>)}
      <div className="summary-row"><span>Delivery</span><strong>{total >= 499 ? 'FREE' : 'Calculated at checkout'}</strong></div>
      <div className="cart-total"><span>Estimated total</span><strong>₹{total}</strong></div>
      {address ? <div className="delivery-details"><h3>Delivery address</h3><p>{address.customerName} · {address.mobileNumber}</p><p>{address.houseNumber}, {address.streetName}</p><p>{address.city} - {address.pincode}</p><Link to="/address">Change delivery address</Link></div> : <div className="delivery-details"><p>Add a delivery address to finish reviewing your basket.</p><Link to="/address">Add delivery address</Link></div>}
      <p className="demo-note">This demo confirms your order locally. No payment is captured.</p><button className="checkout place-order" disabled={!address} onClick={placeOrder}>Place demo order</button><Link className="shop-link" to="/cart">Back to basket</Link>
    </div>}
  </section>;
}
