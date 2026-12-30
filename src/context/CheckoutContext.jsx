import { createContext, useContext, useState } from 'react';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children }) {
  const [address, setAddress] = useState(null);
  const [order, setOrder] = useState(null);
  const value = {
    address,
    setAddress,
    order,
    completeOrder(details) {
      const completed = {
        ...details,
        id: `DB-${Date.now().toString(36).toUpperCase()}`,
        placedAt: new Date().toISOString()
      };
      setOrder(completed);
      return completed;
    }
  };
  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) throw new Error('useCheckout must be used within CheckoutProvider');
  return context;
}
