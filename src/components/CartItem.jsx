import { Minus, Plus, Trash2 } from 'lucide-react';

export default function CartItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="cart-item">
      <span className="cart-emoji">{item.image}</span>
      <div className="cart-item-info"><b>{item.name}</b><small>{item.unit} · ₹{item.price} each</small>
        <div className="qty">
          <button aria-label={`Decrease ${item.name}`} onClick={() => onChangeQty(item.id, -1)}><Minus size={13} /></button>
          <span>{item.qty}</span>
          <button aria-label={`Increase ${item.name}`} onClick={() => onChangeQty(item.id, 1)}><Plus size={13} /></button>
        </div>
      </div>
      <strong>₹{item.price * item.qty}</strong>
      <button className="remove" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}><Trash2 size={16} /></button>
    </div>
  );
}
