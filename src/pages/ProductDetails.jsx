import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Star } from 'lucide-react';
import { getProductById } from '../data/products';
import { useCart } from '../context/CartContext';
import PageHeading from '../components/PageHeading';
import './ProductDetails.css';

export default function ProductDetails() {
  const { productId } = useParams();
  const product = getProductById(productId);
  const [imageFailed, setImageFailed] = useState(false);
  const { cart, addToCart, changeQty } = useCart();
  const navigate = useNavigate();
  if (!product) return <section className="shop-section"><PageHeading title="Product not found" description="This product may have moved. Browse the market to find something fresh." /><Link className="shop-link" to="/products"><ArrowLeft size={16} /> Back to the market</Link></section>;
  const inCart = cart.find(item => item.id === product.id);
  const slug = product.category.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');

  return (
    <section className="shop-section">
      <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={15} /> Back</button>
      <div className="detail-layout">
        <div className="detail-art">{imageFailed ? <span className="detail-emoji">{product.image}</span> : <img className="detail-photo" src={product.photo} alt={product.name} onError={() => setImageFailed(true)} />}{product.discountPercent > 0 && <span className="discount-tag">{product.discountPercent}% off</span>}</div>
        <div className="detail-copy">
          <Link className="product-category" to={`/category/${slug}`}>{product.category} · {product.unit}</Link>
          <h1>{product.name}</h1>
          <div className="product-rating"><Star size={15} fill="currentColor" /> {product.rating} <span>· Loved by our customers</span></div>
          <p>{product.description}</p>
          <p className="availability"><span /> In stock · Ready for delivery</p>
          <div className="detail-price"><strong>₹{product.price}</strong>{product.price < product.mrp && <><del>₹{product.mrp}</del><span>You save ₹{product.mrp - product.price}</span></>}</div>
          {inCart ? <div className="qty detail-qty"><button aria-label={`Decrease ${product.name}`} onClick={() => changeQty(product.id, -1)}><Minus size={15} /></button><span>{inCart.qty} in your basket</span><button aria-label={`Increase ${product.name}`} onClick={() => changeQty(product.id, 1)}><Plus size={15} /></button></div> : <button className="checkout detail-add" onClick={() => addToCart(product)}><Plus size={17} /> Add to basket</button>}
          <div className="detail-note">🥬 Carefully picked · 🚲 Delivered fresh · 💚 Easy everyday shopping</div>
        </div>
      </div>
    </section>
  );
}
