'use client';

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { CartItem, Product } from '@/types/store';
import { saveCartToFirestore } from '@/lib/firebase';

interface CartContextType {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  searchQuery: string;
  selectedDepartment: string;
  subtotal: number;
  totalItems: number;
  freeShippingProgress: number;
  notification: string | null;
  sessionId: string;
  addToCart: (product: Product, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  setIsCartOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedDepartment: (dept: string) => void;
  clearNotification: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const FREE_SHIPPING_THRESHOLD = 1999;
const CART_STORAGE_KEY = 'mohanraj_legacy_cart';
const SESSION_KEY = 'mohanraj_session_id';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [notification, setNotification] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('anon');
  const isLoaded = useRef(false);

  // Initialize session and restore cart from localStorage
  useEffect(() => {
    let sid = localStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = 'usr_' + Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
      localStorage.setItem(SESSION_KEY, sid);
    }
    setSessionId(sid);

    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
    isLoaded.current = true;
  }, []);

  // Sync cart changes to localStorage and Cloud Firestore
  useEffect(() => {
    if (!isLoaded.current) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }

    const currentSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    saveCartToFirestore(sessionId, cart, currentSubtotal).catch(() => {});
  }, [cart, sessionId]);

  const triggerNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  const addToCart = (product: Product, selectedColor?: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          ...product,
          quantity: 1,
          selectedColor: selectedColor || (product.colors ? product.colors[0]?.name : undefined),
        },
      ];
    });
    triggerNotification(`Added "${product.title}" to your cart!`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        triggerNotification('Removed from wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        triggerNotification('Saved to your wishlist');
        return [...prev, productId];
      }
    });
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        searchQuery,
        selectedDepartment,
        subtotal,
        totalItems,
        freeShippingProgress,
        notification,
        sessionId,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        setIsCartOpen,
        setSearchQuery,
        setSelectedDepartment,
        clearNotification: () => setNotification(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
