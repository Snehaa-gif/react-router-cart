import { createContext, useContext, useEffect, useMemo, useState } from "react";

/**
 * CartContext keeps the cart in one place so every page can read and change it.
 * Each cart item is a product plus a `quantity`.
 * The cart is also saved in localStorage, so it survives a page refresh.
 */
const CartContext = createContext(null);

const STORAGE_KEY = "shopeasy-cart";
export const DISCOUNT_RATE = 0.1; // 10% off the total

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  // Save the cart whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const isInCart = (id) => cart.some((item) => item.id === id);

  const addToCart = (product) => {
    setCart((current) => (current.some((item) => item.id === product.id) ? current : [...current, { ...product, quantity: 1 }]));
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const increaseQuantity = (id) => {
    setCart((current) => current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item)));
  };

  // Quantity never goes below 1; use "Remove from Cart" to take an item out
  const decreaseQuantity = (id) => {
    setCart((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item))
    );
  };

  // Totals are worked out from the cart every time it changes
  const totals = useMemo(() => {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    // Work in whole cents so the shown discount and final price always add up exactly
    const subtotalCents = cart.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
    const discountCents = Math.round(subtotalCents * DISCOUNT_RATE);
    return {
      itemCount,
      subtotal: subtotalCents / 100,
      discount: discountCents / 100,
      finalTotal: (subtotalCents - discountCents) / 100,
    };
  }, [cart]);

  const value = { cart, isInCart, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, ...totals };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Small helper so components can write: const { cart } = useCart();
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
