import { Link } from 'react-router-dom';
import { Minus, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { cart, addToCart, changeQty } = useCart();
  const inCart = cart.find(item => item.id === product.id);
  const slug = product.category.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');

  return (
    <article className={`product-card${!product.available ? ' unavailable' : ''}`}>
      <Link to={`/product/${product.id}`} className="product-art" aria-label={`View ${product.name}`}>
        {product.discountPercent > 0 && <span className="discount-tag">{product.discountPercent}% off</span>}
        {imageFailed ? <span className="product-emoji" role="img" aria-label={product.name}>{product.image}</span> : <img className="product-photo" src={product.photo} alt={product.name} loading="lazy" onError={() => setImageFailed(true)} />}
        <span className="product-origin">{product.available ? 'FRESH PICK' : 'SOLD OUT'}</span>
      </Link>
      <div className="product-info">
        <Link className="product-category" to={`/category/${slug}`}>{product.category} · {product.unit}</Link>
        <Link className="product-name" to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
        <p className="product-description">{product.description}</p>
        <div className="product-rating"><Star size={13} fill="currentColor" /> {product.rating} <span>· Popular pick</span></div>
        <div className="product-bottom">
          <span className="product-price"><strong>₹{product.price}</strong>{product.price < product.mrp && <del>₹{product.mrp}</del>}</span>
          {inCart ? (
            <span className="qty compact-qty">
              <button aria-label={`Decrease ${product.name}`} onClick={() => changeQty(product.id, -1)}><Minus size={13} /></button>
              <span>{inCart.qty}</span>
              <button aria-label={`Increase ${product.name}`} onClick={() => changeQty(product.id, 1)}><Plus size={13} /></button>
            </span>
          ) : <button className="add-button" disabled={!product.available} onClick={() => addToCart(product)}><Plus size={15} /> Add</button>}
        </div>
      </div>
    </article>
  );
}
