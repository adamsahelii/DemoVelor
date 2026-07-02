import { createContext, useCallback, useContext, useState } from 'react';

// Simple front-end-only "bag" counter — no backend or checkout.
// Tracks how many items have been added so the header bag icon can
// show a live count.

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [count, setCount] = useState(0);

  const addItem = useCallback(() => {
    setCount((current) => current + 1);
  }, []);

  return (
    <CartContext.Provider value={{ count, addItem }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
