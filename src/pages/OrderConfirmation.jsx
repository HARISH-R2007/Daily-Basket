import { Link, Navigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useCheckout } from '../context/CheckoutContext';
import PageHeading from '../components/PageHeading';

export default function OrderConfirmation() {
  const { order } = useCheckout();
  if (!order) return <Navigate to="/products" replace />;
  return <section className="shop-section confirmation-section">
    <div className="confirmation-mark"><Check size={34} /></div>
    <PageHeading title="Your order is confirmed!" description="Thanks for shopping with us. Your demo order has been confirmed." eyebrow="ORDER CONFIRMED" />
    <div className="confirmation-card">
      <div className="summary-row"><span>Order reference</span><strong>{order.id}</strong></div>
      <div className="summary-row"><span>Items</span><strong>{order.items.reduce((sum, item) => sum + item.qty, 0)}</strong></div>
      <div className="summary-row"><span>Order total</span><strong>₹{order.total}</strong></div>
      <div className="delivery-details"><h3>Delivery address</h3><p>{order.address.customerName} · {order.address.mobileNumber}</p><p>{order.address.houseNumber}, {order.address.streetName}</p><p>{order.address.city} - {order.address.pincode}</p></div>
      <p className="demo-note">This is a local demo confirmation; no payment or delivery request was sent.</p>
    </div>
    <Link className="shop-link" to="/products">Back to the market</Link>
  </section>;
}
