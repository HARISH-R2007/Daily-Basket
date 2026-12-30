import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'daily-basket-cart';

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(item => item && Number.isFinite(item.id) && Number.isFinite(item.qty) && item.qty > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const value = useMemo(() => {
    const addToCart = (product) => setCart(oldCart => {
      const found = oldCart.find(item => item.id === product.id);
      return found
        ? oldCart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
        : [...oldCart, { ...product, qty: 1 }];
    });
    const changeQty = (id, amount) => setCart(oldCart => oldCart
      .map(item => item.id === id ? { ...item, qty: item.qty + amount } : item)
      .filter(item => item.qty > 0));
    const removeFromCart = (id) => setCart(oldCart => oldCart.filter(item => item.id !== id));
    const clearCart = () => setCart([]);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    return { cart, count, total, addToCart, changeQty, removeFromCart, clearCart };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
