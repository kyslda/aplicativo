import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

import { CartItem, Product } from '@/types';

interface StoreContextType {
  cartItems: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, size: string, color: string) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
  isInWishlist: (productId: string) => boolean;
  cartCount: number;
  cartTotal: number;
}

const StoreContext = createContext<StoreContextType | null>(null);

const CART_KEY = '@obsidian_cart';
const WISHLIST_KEY = '@obsidian_wishlist';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(CART_KEY).then(v => {
      if (v) setCartItems(JSON.parse(v));
    });
    AsyncStorage.getItem(WISHLIST_KEY).then(v => {
      if (v) setWishlist(JSON.parse(v));
    });
  }, []);

  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    AsyncStorage.setItem(CART_KEY, JSON.stringify(items));
  };

  const saveWishlist = (ids: string[]) => {
    setWishlist(ids);
    AsyncStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  };

  const addToCart = useCallback((product: Product, size: string, color: string) => {
    setCartItems(prev => {
      const existing = prev.find(
        item => item.product.id === product.id && item.size === size && item.color === color,
      );
      let next: CartItem[];
      if (existing) {
        next = prev.map(item =>
          item.product.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        next = [...prev, { product, size, color, quantity: 1 }];
      }
      AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCartItems(prev => {
      const next = prev.filter(
        item => !(item.product.id === productId && item.size === size && item.color === color),
      );
      AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCartItems(prev => {
      const next = prev.map(item =>
        item.product.id === productId && item.size === size && item.color === color
          ? { ...item, quantity }
          : item,
      );
      AsyncStorage.setItem(CART_KEY, JSON.stringify(next));
      return next;
    });
  }, [removeFromCart]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist(prev => {
      const next = prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId];
      AsyncStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    saveCart([]);
  }, []);

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        clearCart,
        isInWishlist,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
