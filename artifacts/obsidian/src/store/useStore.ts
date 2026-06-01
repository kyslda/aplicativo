import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '../types';

interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (product: Product, size: string, color: { name: string; hex: string }, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  cartTotal: number;
  cartCount: number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      
      addToCart: (product, size, color, quantity = 1) => {
        set((state) => {
          const existingItemIndex = state.cart.findIndex(
            (item) => item.productId === product.id && item.size === size && item.color.name === color.name
          );

          if (existingItemIndex > -1) {
            const newCart = [...state.cart];
            newCart[existingItemIndex].quantity += quantity;
            return { cart: newCart };
          }

          return {
            cart: [
              ...state.cart,
              {
                id: `${product.id}-${size}-${color.name}`,
                productId: product.id,
                product,
                size,
                color,
                quantity,
              },
            ],
          };
        });
      },

      removeFromCart: (productId, size, color) => {
        set((state) => ({
          cart: state.cart.filter(
            (item) => !(item.productId === productId && item.size === size && item.color.name === color)
          ),
        }));
      },

      updateQuantity: (productId, size, color, quantity) => {
        set((state) => ({
          cart: state.cart.map((item) => {
            if (item.productId === productId && item.size === size && item.color.name === color) {
              return { ...item, quantity: Math.max(1, quantity) };
            }
            return item;
          }),
        }));
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) => {
        set((state) => {
          if (state.wishlist.includes(productId)) {
            return { wishlist: state.wishlist.filter((id) => id !== productId) };
          }
          return { wishlist: [...state.wishlist, productId] };
        });
      },

      isInWishlist: (productId) => {
        return get().wishlist.includes(productId);
      },

      get cartTotal() {
        return get().cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      get cartCount() {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'obsidian-store',
    }
  )
);
