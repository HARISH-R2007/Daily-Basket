import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useCheckout } from '../context/CheckoutContext';
import PageHeading from '../components/PageHeading';

export default function Address() {
  const { cart } = useCart();
  const { currentUser } = useAuth();
  const { address, setAddress } = useCheckout();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => ({
    customerName: address?.customerName || currentUser?.name || '',
    mobileNumber: address?.mobileNumber || '',
    houseNumber: address?.houseNumber || '',
    streetName: address?.streetName || '',
    city: address?.city || '',
    pincode: address?.pincode || ''
  }));
  const [error, setError] = useState('');
  const updateField = event => setForm(old => ({ ...old, [event.target.name]: event.target.value }));
  const confirmAddress = event => {
    event.preventDefault();
    if (!/^\d{10}$/.test(form.mobileNumber) || !/^\d{6}$/.test(form.pincode)) {
      setError('Enter a valid 10-digit mobile number and 6-digit pincode.');
      return;
    }
    setAddress(form);
    navigate('/summary');
  };
  if (!cart.length) return <section className="shop-section"><PageHeading title="Delivery address" description="Add a few products before checkout." /><Link className="shop-link" to="/products">Browse products</Link></section>;

  return <section className="shop-section"><PageHeading title="Where should we deliver?" description="Add your delivery details to review your basket." eyebrow="DELIVERY DETAILS" />
    <form className="form-card address-form" onSubmit={confirmAddress}>
      <label>Full name<input name="customerName" autoComplete="name" value={form.customerName} onChange={updateField} required /></label>
      <label>Mobile number<input name="mobileNumber" type="tel" inputMode="numeric" autoComplete="tel" pattern="[0-9]{10}" maxLength="10" value={form.mobileNumber} onChange={updateField} required /></label>
      <label>House / door number<input name="houseNumber" autoComplete="address-line1" value={form.houseNumber} onChange={updateField} required /></label>
      <label>Street / area<input name="streetName" autoComplete="address-line2" value={form.streetName} onChange={updateField} required /></label>
      <label>City<input name="city" autoComplete="address-level2" value={form.city} onChange={updateField} required /></label>
      <label>Pincode<input name="pincode" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" maxLength="6" value={form.pincode} onChange={updateField} required /></label>
      {error && <p className="form-error">{error}</p>}
      <button className="checkout" type="submit">Review your basket</button>
    </form>
  </section>;
}
